import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { verifyAuthToken } from '@/lib/auth'

export default async function AccountPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth_token')?.value

  if (!token) {
    redirect('/sign-in')
  }

  const user = verifyAuthToken(token)

  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-4xl flex-col gap-8 px-6 py-12">
        <div>
          <h1 className="text-3xl font-bold text-slate-50">Account</h1>
          <p className="mt-2 text-sm text-slate-400">
            You are logged in as{' '}
            <span className="font-semibold text-slate-100">{user.name || user.email}</span>.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-xl backdrop-blur">
          <h2 className="text-lg font-semibold text-slate-100">Profile details</h2>
          <dl className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Name</dt>
              <dd className="font-medium">{user.name || 'Not set'}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-400">Email</dt>
              <dd className="font-mono text-slate-100">{user.email}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
