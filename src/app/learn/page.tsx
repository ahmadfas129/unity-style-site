import Link from 'next/link'

export default function LearnPage() {
  const learningPaths = [
    {
      title: 'Getting Started',
      description: 'New to Unity? Start here with the basics',
      level: 'Beginner',
      duration: '10 hours',
      modules: ['Unity Hub Setup', 'Interface Basics', 'First Project', 'Basic Scripting'],
      color: 'from-green-500 to-teal-500',
    },
    {
      title: 'Game Development',
      description: 'Learn to build games from scratch',
      level: 'Intermediate',
      duration: '40 hours',
      modules: ['Game Design', 'Physics & Movement', 'AI & Pathfinding', 'Multiplayer Basics'],
      color: 'from-blue-500 to-purple-500',
    },
    {
      title: 'Graphics & Rendering',
      description: 'Master advanced visual techniques',
      level: 'Advanced',
      duration: '30 hours',
      modules: ['Shader Programming', 'Lighting', 'Post-Processing', 'Optimization'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'XR Development',
      description: 'Build AR and VR experiences',
      level: 'Intermediate',
      duration: '25 hours',
      modules: ['XR Toolkit', 'Hand Tracking', 'Spatial Audio', 'Performance'],
      color: 'from-orange-500 to-red-500',
    },
  ]

  const resources = [
    { title: 'Documentation', description: 'Complete API reference and guides', icon: '📚' },
    { title: 'Video Tutorials', description: 'Step-by-step video courses', icon: '🎥' },
    { title: 'Sample Projects', description: 'Learn from complete examples', icon: '🎮' },
    { title: 'Live Training', description: 'Interactive sessions with experts', icon: '👨‍🏫' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/30 via-blue-950/30 to-cyan-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Learn xengine
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
              Master real-time 3D development with our comprehensive learning resources
            </p>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-50">
          Structured Learning Paths
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {learningPaths.map((path) => (
            <div
              key={path.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-8 transition-all hover:border-slate-700"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${path.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
              <div className="relative">
                <div className="flex items-start justify-between">
                  <h3 className="text-2xl font-semibold text-slate-50">{path.title}</h3>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-400">
                    {path.level}
                  </span>
                </div>
                <p className="mt-3 text-slate-400">{path.description}</p>
                <p className="mt-2 text-sm text-slate-500">Duration: {path.duration}</p>
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Topics Covered
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {path.modules.map((module) => (
                      <li key={module} className="flex items-center gap-2 text-sm text-slate-400">
                        <span className={`block h-1 w-1 rounded-full bg-gradient-to-r ${path.color}`}></span>
                        {module}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="mt-6 rounded-full border border-slate-700 px-6 py-2 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800/50">
                  Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="border-y border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-50">
            Learning Resources
          </h2>
          <div className="grid gap-6 md:grid-cols-4">
            {resources.map((resource) => (
              <div
                key={resource.title}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center transition-all hover:border-slate-700"
              >
                <span className="text-3xl">{resource.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-50">{resource.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{resource.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-purple-950/50 via-blue-950/50 to-cyan-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Start Your Learning Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Join developers learning xengine
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-started"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Get Started Free
            </Link>
            <Link
              href="/community"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Join Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}