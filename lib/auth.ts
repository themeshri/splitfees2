import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import prisma from "@/lib/db"

// Mock user data generator
const generateMockUser = () => {
  const handles = ["cryptoWhale", "moonBoy", "diamondHands", "wojak", "pepe", "ngmi", "wagmi", "degen", "ape", "hodler"]
  const randomHandle = handles[Math.floor(Math.random() * handles.length)] + Math.floor(Math.random() * 9999)
  const followersBase = [100, 500, 1000, 5000, 10000, 50000, 100000]
  const followers = followersBase[Math.floor(Math.random() * followersBase.length)] + Math.floor(Math.random() * 1000)
  
  // Generate a realistic-looking Solana wallet address (Base58, 44 chars)
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
  let wallet = ''
  for (let i = 0; i < 44; i++) {
    wallet += chars[Math.floor(Math.random() * chars.length)]
  }
  
  return {
    id: Math.random().toString(36).substring(7),
    handle: randomHandle,
    followers: followers,
    wallet: wallet,
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Mock Twitter",
      credentials: {
        username: { label: "Twitter Handle", type: "text", placeholder: "@yourhandle" },
      },
      async authorize(credentials) {
        // In development mode, always return a mock user
        if (process.env.USE_MOCK_TWITTER_DATA === "true") {
          const mockData = generateMockUser()
          
          // Check if user exists in database
          let user = await prisma.user.findFirst({
            where: { xHandle: credentials?.username || mockData.handle }
          })
          
          // Create user if doesn't exist
          if (!user) {
            user = await prisma.user.create({
              data: {
                xAccountId: `mock_${mockData.id}`,
                xHandle: credentials?.username || mockData.handle,
                xFollowerCount: mockData.followers,
                solanaWallet: mockData.wallet,
              }
            })
          }
          
          return {
            id: user.id,
            name: user.xHandle,
            email: `${user.xHandle}@mock.local`,
            image: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.xHandle}`,
          }
        }
        
        // Production: implement real Twitter OAuth
        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.userId as string
        
        // Fetch full user data
        const user = await prisma.user.findUnique({
          where: { id: token.userId as string }
        })
        
        if (user) {
          session.user.handle = user.xHandle
          session.user.followers = user.xFollowerCount
          session.user.wallet = user.solanaWallet
        }
      }
      return session
    }
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
}