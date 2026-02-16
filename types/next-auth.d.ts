import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      handle: string
      followers: number
      wallet: string | null
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    name: string
    email: string
    image?: string
  }
}