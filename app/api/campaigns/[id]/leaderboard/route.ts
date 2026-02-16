import { NextResponse } from "next/server"
import prisma from "@/lib/db"

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const scores = await prisma.score.findMany({
      where: { 
        campaignId: params.id,
        periodEnd: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
        }
      },
      include: {
        user: true,
      },
      orderBy: { rawScore: "desc" },
      take: 100,
    })

    // Group by user and sum scores
    const userScores = scores.reduce((acc, score) => {
      if (!acc[score.userId]) {
        acc[score.userId] = {
          user: score.user,
          totalScore: 0,
          postCount: 0,
          rank: 0,
        }
      }
      acc[score.userId].totalScore += score.rawScore
      acc[score.userId].postCount += 1
      return acc
    }, {} as Record<string, any>)

    // Convert to array and add ranks
    const leaderboard = Object.values(userScores)
      .sort((a: any, b: any) => b.totalScore - a.totalScore)
      .map((entry: any, index) => ({
        ...entry,
        rank: index + 1,
        estimatedPayout: calculatePayout(entry.totalScore, Object.values(userScores)),
      }))

    return NextResponse.json({
      leaderboard,
      totalParticipants: leaderboard.length,
      totalScore: leaderboard.reduce((sum: number, e: any) => sum + e.totalScore, 0),
      period: {
        start: new Date(Date.now() - 24 * 60 * 60 * 1000),
        end: new Date(),
      }
    })
  } catch (error) {
    console.error("Error fetching leaderboard:", error)
    return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 })
  }
}

function calculatePayout(userScore: number, allUsers: any[]): number {
  const totalScore = allUsers.reduce((sum, u) => sum + u.totalScore, 0)
  if (totalScore === 0) return 0
  
  // Mock pool of 10 SOL
  const poolSize = 10
  const userShare = userScore / totalScore
  return poolSize * userShare * 0.8 // 80% after platform fee
}