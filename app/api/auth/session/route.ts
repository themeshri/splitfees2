import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = cookies()
    const sessionCookie = cookieStore.get('bagwork-session')
    
    if (!sessionCookie) {
      return NextResponse.json({ user: null })
    }
    
    const sessionData = JSON.parse(sessionCookie.value)
    return NextResponse.json({ user: sessionData })
  } catch (error) {
    return NextResponse.json({ user: null })
  }
}

export async function DELETE() {
  const cookieStore = cookies()
  cookieStore.delete('bagwork-session')
  return NextResponse.json({ success: true })
}