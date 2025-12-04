import Link from 'next/link'

export default function TrainingSimulationSolutionPage() {
  const benefits = [
    {
      title: 'Safer training',
      description: 'Expose learners to realistic scenarios without real-world risk.',
    },
    {
      title: 'Repeatable scenarios',
      description: 'Run consistent exercises and measure performance over time.',
    },
    {
      title: 'Scalable programs',
      description: 'Deliver training anywhere, on devices your learners already use.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-950/40 via-blue-950/30 to-emerald-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Solutions / Training & Simulation</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Immersive training and simulation
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Create interactive experiences that help people practice, learn, and perform with confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact-sales"
                className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-orange-500/25"
              >
                Talk to our team
              </Link>
              <Link
                href="/learn"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                Explore learning paths
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8">
              <h2 className="text-xl font-semibold text-slate-50">{benefit.title}</h2>
              <p className="mt-3 text-sm text-slate-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-orange-950/50 via-blue-950/50 to-emerald-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">Train teams anywhere</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Deliver VR, AR, desktop, and mobile training programs built on the same real-time 3D foundation.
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
