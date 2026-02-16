import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import prisma from "@/lib/db"

export async function POST(request: Request) {
  try {
    const { handle } = await request.json()
    
    // Generate mock user data
    const mockHandle = handle || `degen${Math.floor(Math.random() * 9999)}`
    const followers = Math.floor(Math.random() * 100000) + 100
    
    // Generate realistic Solana wallet address
    const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
    let wallet = ''
    for (let i = 0; i < 44; i++) {
      wallet += chars[Math.floor(Math.random() * chars.length)]
    }
    
    // Create or find user
    let user = await prisma.user.findFirst({
      where: { xHandle: mockHandle }
    })
    
    if (!user) {
      user = await prisma.user.create({
        data: {
          xAccountId: `mock_${Math.random().toString(36).substring(7)}`,
          xHandle: mockHandle,
          xFollowerCount: followers,
          solanaWallet: wallet,
        }
      })
    }
    
    // Set simple session cookie
    const sessionData = {
      userId: user.id,
      handle: user.xHandle,
      followers: user.xFollowerCount,
      wallet: user.solanaWallet
    }
    
    const cookieStore = cookies()
    cookieStore.set('bagwork-session', JSON.stringify(sessionData), {
      httpOnly: true,
      secure: false, // Set to true in production
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    })
    
    return NextResponse.json({ 
      success: true,
      user: sessionData
    })
  } catch (error) {
    console.error("Mock signin error:", error)
    return NextResponse.json({ error: "Failed to sign in" }, { status: 500 })
  }
}