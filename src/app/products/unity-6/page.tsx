import Link from "next/link";

export default function Unity6Page() {
  const features = [
    {
      category: "Graphics & Rendering",
      items: [
        {
          title: "Next-Gen Rendering Pipeline",
          description: "Advanced rendering with ray tracing, global illumination, and HDR support",
        },
        {
          title: "Adaptive Performance",
          description: "Dynamic quality adjustments for optimal performance across all devices",
        },
        {
          title: "Advanced Shader Graph",
          description: "Visual shader creation with node-based workflow",
        },
      ],
    },
    {
      category: "Multiplayer & Networking",
      items: [
        {
          title: "Unity Netcode",
          description: "Built-in networking solution for multiplayer games",
        },
        {
          title: "Dedicated Server Support",
          description: "Deploy and manage dedicated game servers at scale",
        },
        {
          title: "Cross-Play Support",
          description: "Enable players across different platforms to play together",
        },
      ],
    },
    {
      category: "AI & Machine Learning",
      items: [
        {
          title: "AI Navigation",
          description: "Advanced pathfinding and navigation mesh generation",
        },
        {
          title: "ML-Agents Integration",
          description: "Train intelligent agents using reinforcement learning",
        },
        {
          title: "Behavior Trees",
          description: "Visual scripting for complex AI behaviors",
        },
      ],
    },
    {
      category: "Developer Experience",
      items: [
        {
          title: "Hot Reload",
          description: "See code changes instantly without recompiling",
        },
        {
          title: "Improved Build Times",
          description: "Up to 70% faster build times with incremental compilation",
        },
        {
          title: "Enhanced Profiler",
          description: "Deep performance insights with frame-by-frame analysis",
        },
      ],
    },
  ];

  const platforms = [
    "Windows", "Mac", "Linux", "iOS", "Android", "WebGL",
    "PlayStation", "Xbox", "Nintendo Switch", "Meta Quest",
    "Apple Vision Pro", "HoloLens",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/30 via-blue-950/30 to-purple-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 px-4 py-2 text-sm font-semibold text-cyan-400">
              LATEST RELEASE
            </div>
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Unity 6
            </h1>
            <p className="mt-6 text-xl text-slate-300">
              The most powerful and flexible version of Unity yet. Create stunning visuals, 
              build for any platform, and iterate faster than ever before.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-cyan-500/25"
              >
                Download Unity 6
              </Link>
              <Link
                href="/products/unity-6/whats-new"
                className="rounded-full border border-slate-700 bg-slate-900/50 px-8 py-3 text-sm font-semibold text-slate-300 backdrop-blur transition-all hover:border-slate-600 hover:bg-slate-800/50"
              >
                What&apos;s New
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-50">2x Faster</h3>
            <p className="mt-3 text-slate-400">
              Optimized runtime and editor performance means you can iterate faster and ship sooner
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-50">Stunning Visuals</h3>
            <p className="mt-3 text-slate-400">
              Next-generation rendering capabilities for console-quality graphics on any platform
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-50">Ship Everywhere</h3>
            <p className="mt-3 text-slate-400">
              Deploy to 20+ platforms from a single project with platform-specific optimizations
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 md:text-4xl">
          Everything You Need to Create
        </h2>
        <div className="space-y-16">
          {features.map((category) => (
            <div key={category.category}>
              <h3 className="mb-6 text-xl font-semibold text-cyan-400">
                {category.category}
              </h3>
              <div className="grid gap-6 md:grid-cols-3">
                {category.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-slate-800 bg-slate-900/40 p-6"
                  >
                    <h4 className="text-lg font-semibold text-slate-50">{item.title}</h4>
                    <p className="mt-2 text-sm text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms Section */}
      <section className="border-y border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
              Build Once, Deploy Everywhere
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Unity 6 supports more platforms than any other game engine
            </p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {platforms.map((platform) => (
              <div
                key={platform}
                className="rounded-full border border-slate-700 bg-slate-800/50 px-6 py-3 text-sm font-medium text-slate-300"
              >
                {platform}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Start Creating with Unity 6
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Free for individuals and small teams making less than $100K annually
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/pricing"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              View Pricing Plans
            </Link>
            <Link
              href="/learn/unity-6"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Learn Unity 6
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}