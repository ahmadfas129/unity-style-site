import Link from 'next/link'

export default function InsightsProductPage() {
  const highlights = [
    'Real-time analytics for player behavior and engagement',
    'Custom events to track what matters most to your game',
    'Dashboards to monitor performance and retention',
    'Data to inform LiveOps, monetization, and design decisions',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/40 via-blue-950/30 to-slate-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Product / Insights</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Unity Insights
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Understand how players engage with your experiences so you can grow more effectively.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-indigo-500/25"
              >
                Start with Insights
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
          <h2 className="text-xl font-semibold text-slate-50">What you can track</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
