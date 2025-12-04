import Database from 'better-sqlite3'
import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')
const dbPath = path.join(dataDir, 'app.db')

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const db = new Database(dbPath)

// Initialize users table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    name TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`)

export type DbUserRow = {
  id: number
  email: string
  password_hash: string
  name: string | null
  created_at: string
  updated_at: string
}

export function findUserByEmail(email: string): DbUserRow | undefined {
  const stmt = db.prepare<DbUserRow, [string]>('SELECT * FROM users WHERE email = ?')
  return stmt.get(email) as DbUserRow | undefined
}

export function findUserById(id: number): DbUserRow | undefined {
  const stmt = db.prepare<DbUserRow, [number]>('SELECT * FROM users WHERE id = ?')
  return stmt.get(id) as DbUserRow | undefined
}

export function createUser(params: { email: string; passwordHash: string; name?: string }): DbUserRow {
  const now = new Date().toISOString()
  const stmt = db.prepare<DbUserRow, [string, string, string | null, string, string]>(
    'INSERT INTO users (email, password_hash, name, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
  )
  const info = stmt.run(params.email, params.passwordHash, params.name ?? null, now, now)
  const id = Number(info.lastInsertRowid)
  const user = findUserById(id)
  if (!user) {
    throw new Error('Failed to load user after insert')
  }
  return user
}

export default db
