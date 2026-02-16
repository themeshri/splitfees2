import { NextResponse } from "next/server"
import prisma from "@/lib/db"

export async function GET() {
  try {
    const campaigns = await prisma.campaign.findMany({
      where: { status: "ACTIVE" },
      include: {
        project: true,
        _count: {
          select: {
            campaignUsers: true,
            scores: true,
          }
        },
        distributions: {
          orderBy: { createdAt: "desc" },
          take: 1,
        }
      }
    })

    // Calculate total fee pool for each campaign
    const campaignsWithStats = await Promise.all(campaigns.map(async (campaign) => {
      const fees = await prisma.feeTransaction.aggregate({
        where: { projectId: campaign.project.id },
        _sum: { amountSol: true }
      })
      
      const distributed = await prisma.distribution.aggregate({
        where: { 
          campaignId: campaign.id,
          status: "COMPLETED"
        },
        _sum: { distributedSol: true }
      })
      
      return {
        ...campaign,
        totalFeesCollected: fees._sum.amountSol || 0,
        totalDistributed: distributed._sum.distributedSol || 0,
        currentPool: (fees._sum.amountSol || 0) - (distributed._sum.distributedSol || 0),
        nextPayout: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
      }
    }))

    return NextResponse.json(campaignsWithStats)
  } catch (error) {
    console.error("Error fetching campaigns:", error)
    return NextResponse.json({ error: "Failed to fetch campaigns" }, { status: 500 })
  }
}