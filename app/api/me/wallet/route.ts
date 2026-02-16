import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/db"

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }
    
    const { wallet } = await request.json()
    
    // Basic Solana address validation (44 chars, Base58)
    const isValidAddress = /^[1-9A-HJ-NP-Za-km-z]{44}$/.test(wallet)
    
    if (!isValidAddress) {
      return NextResponse.json({ error: "Invalid Solana wallet address" }, { status: 400 })
    }
    
    // Update user's wallet address
    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { solanaWallet: wallet }
    })
    
    return NextResponse.json({ 
      message: "Wallet address updated successfully",
      wallet: user.solanaWallet 
    })
  } catch (error) {
    console.error("Error updating wallet:", error)
    return NextResponse.json({ error: "Failed to update wallet" }, { status: 500 })
  }
}