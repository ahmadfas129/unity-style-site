import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import jwt from 'jsonwebtoken'
import AdminLogoutButton from '@/components/AdminLogoutButton'

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-me'

type AdminPayload = {
  role: string
  email: string
}

function verifyAdminToken(token: string): AdminPayload | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as AdminPayload
    if (payload.role !== 'admin') return null
    return payload
  } catch {
    return null
  }
}

export default async function AdminDashboardPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('admin_token')?.value

  if (!token) {
    redirect('/admin/login')
  }

  const admin = verifyAdminToken(token)

  if (!admin) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <div className="mx-auto flex min-h-[calc(100vh-200px)] max-w-6xl flex-col gap-10 px-6 py-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-50 md:text-4xl">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Signed in as{' '}
              <span className="font-semibold text-slate-100">{admin.email}</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 shadow-sm hover:border-slate-500 hover:bg-slate-800/80"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/10 text-xs text-cyan-300">
                ●
              </span>
              System healthy
            </button>

            <AdminLogoutButton />
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950 p-6 shadow-xl shadow-cyan-500/5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Total users</p>
            <p className="mt-3 text-3xl font-semibold text-slate-50">1.2k</p>
            <p className="mt-2 text-xs text-emerald-400">+4.3% vs last week</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950 p-6 shadow-xl shadow-cyan-500/5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Active sessions</p>
            <p className="mt-3 text-3xl font-semibold text-slate-50">87</p>
            <p className="mt-2 text-xs text-slate-400">Live users across the platform</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900 to-slate-950 p-6 shadow-xl shadow-cyan-500/5">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">System status</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-sm font-medium text-emerald-400">All services operational</p>
            </div>
            <p className="mt-2 text-xs text-slate-400">No incidents reported in the last 24 hours</p>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent users / signups */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-6 shadow-lg shadow-black/40">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-100">Recent sign-ups</h2>
                <p className="mt-1 text-xs text-slate-400">Latest users who created an account.</p>
              </div>
              <button className="text-xs font-medium text-cyan-400 hover:text-cyan-300">
                View all
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800/70 bg-slate-950">
              <table className="min-w-full divide-y divide-slate-800 text-sm">
                <thead className="bg-slate-950/80">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      User
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Email
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Joined
                    </th>
                    <th className="px-4 py-2 text-right text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  <tr className="hover:bg-slate-900/60">
                    <td className="px-4 py-3 text-slate-100">Demo User</td>
                    <td className="px-4 py-3 text-slate-300">user@example.com</td>
                    <td className="px-4 py-3 text-slate-400">Just now</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                        Active
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-900/60">
                    <td className="px-4 py-3 text-slate-100">Unity Studio</td>
                    <td className="px-4 py-3 text-slate-300">studio@example.com</td>
                    <td className="px-4 py-3 text-slate-400">2 hours ago</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex rounded-full bg-yellow-500/10 px-2.5 py-1 text-xs font-medium text-yellow-300">
                        Pending
                      </span>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-900/60">
                    <td className="px-4 py-3 text-slate-100">Creator Hub</td>
                    <td className="px-4 py-3 text-slate-300">creator@example.com</td>
                    <td className="px-4 py-3 text-slate-400">Yesterday</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex rounded-full bg-slate-500/20 px-2.5 py-1 text-xs font-medium text-slate-200">
                        Inactive
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity & quick actions */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6 shadow-lg shadow-black/40">
              <h2 className="text-sm font-semibold text-slate-100">Recent activity</h2>
              <p className="mt-1 text-xs text-slate-400">Key admin events in the last 24 hours.</p>

              <ol className="mt-4 space-y-4 text-xs text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                  <div>
                    <p>New user registration from <span className="font-medium">creator@example.com</span>.</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">5 minutes ago</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                  <div>
                    <p>Authentication service health check passed.</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">23 minutes ago</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-slate-400" />
                  <div>
                    <p>Background job cycle completed successfully.</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">1 hour ago</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-cyan-900/40 via-slate-950 to-blue-950 p-6 shadow-lg shadow-cyan-500/20">
              <h2 className="text-sm font-semibold text-slate-100">Quick actions</h2>
              <p className="mt-1 text-xs text-slate-300">
                Common tasks you&apos;ll perform while administering the platform.
              </p>

              <div className="mt-4 space-y-3 text-xs">
                <button className="flex w-full items-center justify-between rounded-lg border border-cyan-500/40 bg-slate-950/60 px-3 py-2 text-left text-cyan-100 hover:border-cyan-400 hover:bg-slate-900">
                  <span>Review new sign-ups</span>
                  <span className="text-[10px] text-cyan-300">Coming soon</span>
                </button>
                <button className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-left text-slate-100 hover:border-slate-500 hover:bg-slate-900">
                  <span>Manage roles &amp; permissions</span>
                  <span className="text-[10px] text-slate-400">Coming soon</span>
                </button>
                <button className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-left text-slate-100 hover:border-slate-500 hover:bg-slate-900">
                  <span>View system logs</span>
                  <span className="text-[10px] text-slate-400">Coming soon</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
