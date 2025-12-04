import Link from 'next/link'

export default function ProductsPage() {
  const products = [
    {
      title: 'Unity 6',
      description: 'The latest and most powerful version of Unity with next-gen rendering and performance.',
      href: '/products/unity-6',
      features: ['Advanced graphics', 'AI tools', 'Multiplayer', 'Cross-platform'],
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Unity Engine',
      description: 'Professional real-time 3D development platform for creating games and experiences.',
      href: '/products/engine',
      features: ['Visual scripting', 'Asset pipeline', 'Editor tools', 'Performance profiler'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Cloud Build',
      description: 'Automated build pipeline in the cloud for faster iteration and deployment.',
      href: '/products/cloud-build',
      features: ['CI/CD pipeline', 'Multi-platform', 'Build automation', 'Version control'],
      gradient: 'from-green-500 to-teal-500',
    },
    {
      title: 'LiveOps',
      description: 'Manage and update your live games without releasing new builds.',
      href: '/products/liveops',
      features: ['Remote config', 'A/B testing', 'Content updates', 'Player segments'],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'Insights',
      description: 'Analytics and insights to understand player behavior and optimize your game.',
      href: '/products/insights',
      features: ['Real-time data', 'Custom events', 'Player analytics', 'Performance metrics'],
      gradient: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/30 via-purple-950/30 to-pink-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              xengine Products
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
              Everything you need to create, operate, and monetize amazing real-time 3D experiences
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.title}
              href={product.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-8 transition-all hover:border-slate-700"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
              <div className="relative">
                <h2 className="text-2xl font-semibold text-slate-50 group-hover:text-white">
                  {product.title}
                </h2>
                <p className="mt-3 text-slate-400">
                  {product.description}
                </p>
                <div className="mt-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Key Features
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-400">
                        <span className={`block h-1 w-1 rounded-full bg-gradient-to-r ${product.gradient}`}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center text-sm font-semibold text-slate-400 group-hover:text-white">
                  Learn more
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Choose the products that fit your needs and start building today
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/pricing"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              View Pricing
            </Link>
            <Link
              href="/contact-sales"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}