'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function AdminLogoutButton() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    if (loading) return
    try {
      setLoading(true)
      await fetch('/api/admin/logout', { method: 'POST' })
      router.push('/')
      router.refresh()
    } catch (error) {
      console.error('Admin logout failed', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-full border border-red-500/60 bg-red-500/5 px-4 py-2 text-xs font-semibold text-red-300 shadow-sm hover:border-red-400 hover:bg-red-500/15 disabled:opacity-60"
    >
      <span className="h-2 w-2 rounded-full bg-red-400" />
      {loading ? 'Signing out...' : 'Admin log out'}
    </button>
  )
}
