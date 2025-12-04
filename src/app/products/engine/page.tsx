import Link from 'next/link'

export default function UnityEngineProductPage() {
  const highlights = [
    'Real-time 2D and 3D rendering engine',
    'Rich editor tools for scene building and iteration',
    'Extensive scripting API with C#',
    'Support for 20+ platforms from mobile to console and XR',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-slate-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Product / Engine</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Unity Engine
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              A real-time development platform built to help you create games and experiences for any device.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-cyan-500/25"
              >
                Download Unity
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                View plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
            <h2 className="text-xl font-semibold text-slate-50">Key capabilities</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
            <h2 className="text-xl font-semibold text-slate-50">Part of the Unity ecosystem</h2>
            <p className="mt-4 text-sm text-slate-300">
              Use Unity Engine together with services like Cloud Build, LiveOps, and Insights to support your entire
              lifecycle from creation to launch and beyond.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
