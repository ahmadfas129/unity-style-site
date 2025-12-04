import { NextResponse } from 'next/server'
import { registerUser, createAuthToken } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, name } = body ?? {}

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
    }

    const user = await registerUser({ email, password, name })
    const token = createAuthToken(user)

    const res = NextResponse.json({ user }, { status: 201 })
    res.cookies.set('auth_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
    return res
  } catch (error) {
    if (error instanceof Error && error.message === 'Email already in use') {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }
    console.error('Signup error', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
