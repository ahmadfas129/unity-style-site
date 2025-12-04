import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { verifyAuthToken } from '@/lib/auth'

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth_token')?.value
    if (!token) {
      return NextResponse.json({ user: null }, { status: 200 })
    }

    const user = verifyAuthToken(token)
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 })
    }

    return NextResponse.json({ user }, { status: 200 })
  } catch (error) {
    console.error('Me route error', error)
    return NextResponse.json({ user: null }, { status: 200 })
  }
}
