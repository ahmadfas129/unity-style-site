import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-me'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@unity.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '@Abc123456'
const ADMIN_EXPIRES_IN = '1d'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body ?? {}

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Invalid admin credentials' }, { status: 401 })
    }

    const token = jwt.sign({ role: 'admin', email }, JWT_SECRET, { expiresIn: ADMIN_EXPIRES_IN })

    const res = NextResponse.json({ ok: true }, { status: 200 })
    res.cookies.set('admin_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
    })

    return res
  } catch (error) {
    console.error('Admin login error', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
