import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { DbUserRow, createUser as dbCreateUser, findUserByEmail } from '@/lib/db'

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-me'
const JWT_EXPIRES_IN = '7d'

export type PublicUser = Pick<DbUserRow, 'id' | 'email' | 'name'>

export function toPublicUser(user: DbUserRow): PublicUser {
  return { id: user.id, email: user.email, name: user.name }
}

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10
  return bcrypt.hash(password, saltRounds)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export async function registerUser(params: {
  email: string
  password: string
  name?: string
}): Promise<PublicUser> {
  const existing = findUserByEmail(params.email.toLowerCase())
  if (existing) {
    throw new Error('Email already in use')
  }

  const passwordHash = await hashPassword(params.password)
  const user = dbCreateUser({ email: params.email.toLowerCase(), passwordHash, name: params.name })
  return toPublicUser(user)
}

export async function authenticateUser(params: {
  email: string
  password: string
}): Promise<PublicUser | null> {
  const user = findUserByEmail(params.email.toLowerCase())
  if (!user) return null

  const ok = await verifyPassword(params.password, user.password_hash)
  if (!ok) return null

  return toPublicUser(user)
}

export function createAuthToken(user: PublicUser): string {
  return jwt.sign({ sub: user.id, email: user.email, name: user.name }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  })
}

export function verifyAuthToken(token: string): PublicUser | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { sub: number; email: string; name?: string | null }
    return { id: payload.sub, email: payload.email, name: payload.name ?? null }
  } catch {
    return null
  }
}
