import Link from 'next/link'

export default function DigitalTwinsSolutionPage() {
  const useCases = [
    {
      title: 'Design review',
      description: 'Bring CAD and BIM data into an interactive, real-time 3D environment for faster decisions.',
    },
    {
      title: 'Operations & monitoring',
      description: 'Connect to live data to visualize systems, track status, and simulate scenarios.',
    },
    {
      title: 'Training & simulation',
      description: 'Create safe, immersive training environments based on real-world assets.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/40 via-emerald-950/30 to-blue-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Solutions / Digital Twins</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Transform data into interactive digital twins
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Visualize complex assets and environments in real time to accelerate decisions and unlock new insights.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact-sales"
                className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-emerald-500/25"
              >
                Talk to an expert
              </Link>
              <Link
                href="/learn"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                Learn how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-xl font-semibold text-slate-50">{useCase.title}</h2>
              <p className="mt-3 text-sm text-slate-400">{useCase.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/50 via-emerald-950/50 to-blue-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">Bring your data to life</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            From smart buildings to complex industrial systems, use Unity to turn data streams into interactive experiences.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/solutions"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Explore all solutions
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
