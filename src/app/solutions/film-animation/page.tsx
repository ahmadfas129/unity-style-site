import Link from 'next/link'

export default function FilmAnimationSolutionPage() {
  const pillars = [
    {
      title: 'Real-time production',
      description: 'Visualize scenes live, make changes instantly, and iterate with directors and clients in the room.',
    },
    {
      title: 'Virtual production',
      description: 'Combine LED volumes, real-time rendering, and in-camera VFX to modernize your pipeline.',
    },
    {
      title: 'Previsualization',
      description: 'Block out shots, camera moves, and lighting before you step on set.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/40 via-blue-950/30 to-pink-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">Solutions / Film & Animation</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Real-time storytelling for film and animation
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Bring your characters and worlds to life with a real-time platform built for cinematic storytelling.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-purple-500/25"
              >
                Explore tools
              </Link>
              <Link
                href="/learn"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                View learning resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-xl font-semibold text-slate-50">{pillar.title}</h2>
              <p className="mt-3 text-sm text-slate-400">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-purple-950/50 via-blue-950/50 to-pink-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">See what creators are making</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Studios worldwide use Unity for previz, virtual production, and animated series.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/community"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Explore community
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              View plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
