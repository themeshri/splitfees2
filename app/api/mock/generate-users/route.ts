import { NextResponse } from "next/server"
import prisma from "@/lib/db"

const userHandles = [
  "CryptoKing", "MoonMission", "DiamondApe", "WhaleTrades", "DeFiDegen",
  "NFTCollector", "SolanaMaxi", "PumpMaster", "BagHolder", "YieldFarmer",
  "TokenFlip", "ChartWatcher", "AlphaHunter", "GemFinder", "LiquidityPro"
]

export async function POST() {
  try {
    // Only allow in development
    if (process.env.USE_MOCK_TWITTER_DATA !== "true") {
      return NextResponse.json({ error: "Only available in development" }, { status: 403 })
    }

    const users = []
    const count = parseInt(process.env.MOCK_USER_COUNT || "20")

    for (let i = 0; i < count; i++) {
      const handle = `${userHandles[i % userHandles.length]}${Math.floor(Math.random() * 9999)}`
      const followers = Math.floor(Math.random() * 100000) + 100
      
      const user = await prisma.user.create({
        data: {
          xAccountId: `mock_${Math.random().toString(36).substring(7)}`,
          xHandle: handle,
          xFollowerCount: followers,
          solanaWallet: `${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 6)}`,
        }
      })
      
      users.push(user)
    }

    // Create a sample project and campaign
    const project = await prisma.project.upsert({
      where: { contractAddress: "mockCA123456789" },
      update: {},
      create: {
        name: "Mock Token",
        ticker: "MOCK",
        contractAddress: "mockCA123456789",
        creatorWallet: "mockCreator123",
        platformWallet: "mockPlatform123",
        logoUrl: "https://api.dicebear.com/7.x/shapes/svg?seed=mock",
        website: "https://mocktoken.com",
      }
    })

    const campaign = await prisma.campaign.upsert({
      where: { id: "mock-campaign-1" },
      update: {},
      create: {
        id: "mock-campaign-1",
        projectId: project.id,
        status: "ACTIVE",
      }
    })

    // Add some users to the campaign
    for (let i = 0; i < Math.min(10, users.length); i++) {
      await prisma.campaignUser.create({
        data: {
          campaignId: campaign.id,
          userId: users[i].id,
        }
      }).catch(() => {}) // Ignore if already exists
    }

    return NextResponse.json({
      message: `Generated ${users.length} mock users`,
      users: users.slice(0, 5), // Return first 5 as sample
      project,
      campaign,
    })
  } catch (error) {
    console.error("Error generating mock users:", error)
    return NextResponse.json({ error: "Failed to generate users" }, { status: 500 })
  }
}