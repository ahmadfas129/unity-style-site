export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero with video background */}
      <section className="relative overflow-hidden border-b border-slate-800">
        {/* Background video - place your MP4 at public/videos/hero.mp4 or update the src to an external href */}
        <div className="absolute inset-0">
          {/* Use a Google-hosted MP4 here (Drive, Cloud Storage, etc.) */}
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 py-24 lg:flex-row lg:items-center lg:py-32">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">
              Real-time development platform
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Create and grow amazing experiences for any device
            </h1>
            <p className="mt-6 max-w-xl text-base text-slate-200 md:text-lg">
              Build games, apps, and interactive experiences once and deploy them across mobile, console, desktop,
              and XR devices worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-cyan-500/25"
              >
                Go create
              </a>
              <a
                href="/pricing"
                className="rounded-full border border-slate-500 px-8 py-3 text-sm font-semibold text-slate-50 transition-all hover:border-slate-300 hover:bg-slate-900/60"
              >
                Plans and pricing
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-xs text-slate-300 md:text-sm">
              <div>
                <div className="text-lg font-semibold text-slate-50">20+</div>
                <div className="mt-1 text-slate-400">end-user platforms supported</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-50">3.6B</div>
                <div className="mt-1 text-slate-400">downloads per month of Made with Unity apps</div>
              </div>
              <div>
                <div className="text-lg font-semibold text-slate-50">82%</div>
                <div className="mt-1 text-slate-400">of top games use Unity to grow</div>
              </div>
            </div>
          </div>

          {/* Optional side card linking to xengine video via href */}
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="gradient-border mt-4 max-w-md rounded-2xl bg-slate-950/80 p-5 text-sm text-slate-200 backdrop-blur-md lg:mt-0"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Featured</p>
            <p className="mt-3 font-semibold text-slate-50">See what creators are building with xengine</p>
            <p className="mt-2 text-xs text-slate-300">
              Watch highlight reels, learn from success stories, and explore the latest announcements on xengine.
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-cyan-300">
              Watch on xengine
              <svg className="ml-1 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </a>
        </div>
      </section>

          {/* Creator journeys, inspired by xengine */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Games</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-50">Create and grow amazing games</h2>
            <p className="mt-3 text-sm text-slate-300">
              Build once and ship to mobile, console, PC, and XR with our end-to-end tools for creation, launch,
              and live operations.
            </p>
            <a href="/solutions/games" className="mt-4 inline-flex items-center text-sm font-semibold text-cyan-300">
              Explore game solutions
              <svg className="ml-1 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Industry</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-50">Transform your 3D data</h2>
            <p className="mt-3 text-sm text-slate-300">
              Turn CAD, BIM, and 3D data into immersive apps for automotive, architecture, manufacturing, and more.
            </p>
            <a href="/solutions" className="mt-4 inline-flex items-center text-sm font-semibold text-emerald-300">
              Explore industry solutions
              <svg className="ml-1 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">Grow</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-50">Grow your business from day one</h2>
            <p className="mt-3 text-sm text-slate-300">
              Use services like LiveOps and Insights to understand players, run campaigns, and scale your business.
            </p>
            <a href="/products/liveops" className="mt-4 inline-flex items-center text-sm font-semibold text-indigo-300">
              Explore growth tools
              <svg className="ml-1 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        {/* Secondary navigation similar to Resources / Learn / Community / Plans */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-4">
          <a href="/products" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm transition hover:border-slate-600 hover:bg-slate-900">
            <p className="font-semibold text-slate-50">Products</p>
            <p className="mt-1 text-xs text-slate-300">Unity 6, engine, Cloud Build, LiveOps, Insights, and more.</p>
          </a>
          <a href="/learn" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm transition hover:border-slate-600 hover:bg-slate-900">
            <p className="font-semibold text-slate-50">Learn</p>
            <p className="mt-1 text-xs text-slate-300">Online learning paths, tutorials, certifications, and tools.</p>
          </a>
          <a href="/community" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm transition hover:border-slate-600 hover:bg-slate-900">
            <p className="font-semibold text-slate-50">Community</p>
            <p className="mt-1 text-xs text-slate-300">Join the worldwide network of Unity creators.</p>
          </a>
          <a href="/pricing" className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm transition hover:border-slate-600 hover:bg-slate-900">
            <p className="font-semibold text-slate-50">Plans and pricing</p>
            <p className="mt-1 text-xs text-slate-300">Compare Personal, Plus, Pro, and Enterprise options.</p>
          </a>
        </div>
      </section>
    </main>
  )
}
