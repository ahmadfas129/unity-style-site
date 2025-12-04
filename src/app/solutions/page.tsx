import Link from 'next/link'

export default function SolutionsPage() {
  const solutions = [
    {
      title: 'Games',
      description: 'Build and operate successful games across mobile, console, PC, and AR/VR platforms.',
      href: '/solutions/games',
      icon: '🎮',
      stats: '50% of all mobile games',
      color: 'from-green-500 to-blue-500',
    },
    {
      title: 'Film & Animation',
      description: 'Create stunning visuals and immersive storytelling experiences for film and media.',
      href: '/solutions/film-animation',
      icon: '🎬',
      stats: 'Used in blockbuster films',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Digital Twins',
      description: 'Build accurate 3D representations of real-world environments and systems.',
      href: '/solutions/digital-twins',
      icon: '🏢',
      stats: 'Enterprise solutions',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Training & Simulation',
      description: 'Create immersive training experiences for education, defense, and enterprise.',
      href: '/solutions/training-simulation',
      icon: '🎓',
      stats: 'Trusted by Fortune 500',
      color: 'from-orange-500 to-red-500',
    },
  ]

  const industries = [
    'Automotive', 'Architecture', 'Construction', 'Manufacturing',
    'Healthcare', 'Education', 'Defense', 'Retail',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/30 via-blue-950/30 to-purple-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Solutions for Every Industry
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
              Unity powers real-time 3D experiences across games, media, architecture, automotive, and more
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {solutions.map((solution) => (
            <Link
              key={solution.title}
              href={solution.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-8 transition-all hover:border-slate-700"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-4xl">{solution.icon}</span>
                    <h2 className="mt-4 text-2xl font-semibold text-slate-50 group-hover:text-white">
                      {solution.title}
                    </h2>
                    <p className="mt-3 text-slate-400">
                      {solution.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-slate-500">
                      {solution.stats}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex items-center text-sm font-semibold text-slate-400 group-hover:text-white">
                  Explore solution
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section className="border-y border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-slate-50 md:text-4xl">
            Trusted Across Industries
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
            Leading companies use Unity to transform their industries with real-time 3D
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {industries.map((industry) => (
              <div
                key={industry}
                className="rounded-full border border-slate-700 bg-slate-800/50 px-6 py-3 text-sm font-medium text-slate-300"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-slate-50 md:text-4xl">
          Why Choose Unity?
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-50">Real-Time Performance</h3>
            <p className="mt-2 text-sm text-slate-400">
              Deliver high-fidelity experiences with optimized performance across all platforms
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-teal-500/20">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-50">Cross-Platform</h3>
            <p className="mt-2 text-sm text-slate-400">
              Build once and deploy everywhere with support for 20+ platforms
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-50">Community & Support</h3>
            <p className="mt-2 text-sm text-slate-400">
              Join millions of creators with extensive resources and expert support
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-green-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Find Your Perfect Solution
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Let us help you discover how Unity can transform your industry
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact-sales"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Talk to an Expert
            </Link>
            <Link
              href="/get-started"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Try Unity Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}