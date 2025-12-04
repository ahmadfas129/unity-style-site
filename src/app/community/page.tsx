import Link from 'next/link'

export default function CommunityPage() {
  const sections = [
    {
      title: 'Forums & Discussions',
      description: 'Connect with xengine creators, ask questions, and share your work.',
      items: ['Scripting help', 'Graphics & rendering', 'Multiplayer', 'Editor & tools'],
    },
    {
      title: 'Groups & Meetups',
      description: 'Join creator groups, local meetups, and online events around the world.',
      items: ['User groups', 'Online meetups', 'Game jams', 'Hackathons'],
    },
    {
      title: 'Creator Stories',
      description: 'See how teams of all sizes are building with Unity and growing their communities.',
      items: ['Success stories', 'Case studies', 'Spotlight projects', 'Studio highlights'],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/30 via-blue-950/30 to-purple-950/30" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Community</p>
            <h1 className="mt-4 text-5xl font-bold text-slate-50 md:text-6xl">
              Join the worldwide xengine community
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Learn, share, and get inspired alongside millions of creators building the future of real-time 3D.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/learn"
                className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-cyan-500/25"
              >
                Start learning
              </Link>
              <Link
                href="/sign-in"
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-900/50"
              >
                Sign in to forums
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-slate-50">{section.title}</h2>
              <p className="mt-3 text-sm text-slate-400">{section.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">Be part of the conversation</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Share feedback, showcase your work, and collaborate with other creators in the xengine ecosystem.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/sign-in"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Join the community
            </Link>
            <Link
              href="/learn"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Explore resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
