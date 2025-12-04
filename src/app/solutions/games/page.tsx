import Link from "next/link";

export default function GamesSolutionPage() {
  const gameTypes = [
    {
      title: "Mobile Games",
      description: "Build and monetize games for iOS and Android with a single codebase",
      features: [
        "Cross-platform development",
        "Touch input optimization",
        "Mobile-specific rendering",
        "Battery optimization",
      ],
      examples: ["Pokémon GO", "Call of Duty Mobile", "Genshin Impact"],
    },
    {
      title: "Console & PC Games",
      description: "Create AAA experiences with cutting-edge graphics and performance",
      features: [
        "High-fidelity graphics",
        "Advanced physics",
        "Platform-specific features",
        "Achievement integration",
      ],
      examples: ["Ori and the Blind Forest", "Cuphead", "Hollow Knight"],
    },
    {
      title: "AR/VR Games",
      description: "Build immersive experiences for the next generation of gaming",
      features: [
        "XR toolkit support",
        "Hand tracking",
        "Spatial audio",
        "Cross-platform XR",
      ],
      examples: ["Beat Saber", "Job Simulator", "Superhot VR"],
    },
    {
      title: "Multiplayer Games",
      description: "Create connected experiences that bring players together",
      features: [
        "Netcode for GameObjects",
        "Relay & Lobby services",
        "Voice chat integration",
        "Anti-cheat solutions",
      ],
      examples: ["Fall Guys", "Among Us", "Rust"],
    },
  ];

  const tools = [
    {
      category: "Create",
      items: [
        {
          title: "Unity Editor",
          description: "Professional tools for game development",
        },
        {
          title: "Visual Scripting",
          description: "Create gameplay without coding",
        },
        {
          title: "Animation Tools",
          description: "Bring characters and worlds to life",
        },
      ],
    },
    {
      category: "Operate",
      items: [
        {
          title: "Unity Gaming Services",
          description: "Backend services for live games",
        },
        {
          title: "LiveOps",
          description: "Update content without new builds",
        },
        {
          title: "Cloud Save",
          description: "Player progress synchronization",
        },
      ],
    },
    {
      category: "Grow",
      items: [
        {
          title: "Unity Ads",
          description: "Monetization through advertising",
        },
        {
          title: "Unity IAP",
          description: "In-app purchases made simple",
        },
        {
          title: "Analytics",
          description: "Understand player behavior",
        },
      ],
    },
  ];

  const stats = [
    { value: "50%", label: "of all mobile games" },
    { value: "71%", label: "of top 1000 games" },
    { value: "20+", label: "platforms supported" },
    { value: "3.6B", label: "monthly downloads" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/30 via-blue-950/30 to-purple-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full bg-gradient-to-r from-green-500/10 to-blue-500/10 px-4 py-2 text-sm font-semibold text-green-400">
              SOLUTIONS FOR GAMES
            </div>
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Build Games Players Love
            </h1>
            <p className="mt-6 text-xl text-slate-300">
              From indie to AAA, mobile to console, Unity powers the world&apos;s most successful games. 
              Create, operate, and monetize amazing games across every platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-started"
                className="rounded-full bg-gradient-to-r from-green-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-green-500/25"
              >
                Start Building
              </Link>
              <Link
                href="/contact-sales"
                className="rounded-full border border-slate-700 bg-slate-900/50 px-8 py-3 text-sm font-semibold text-slate-300 backdrop-blur transition-all hover:border-slate-600 hover:bg-slate-800/50"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-slate-800 bg-slate-900/30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-green-400">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Types */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 md:text-4xl">
          Build Any Type of Game
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {gameTypes.map((type) => (
            <div
              key={type.title}
              className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-8"
            >
              <h3 className="text-2xl font-semibold text-slate-50">{type.title}</h3>
              <p className="mt-3 text-slate-400">{type.description}</p>
              
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {type.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="mt-1.5 block h-1 w-1 rounded-full bg-green-500"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
                  Success Stories
                </h4>
                <div className="flex flex-wrap gap-2">
                  {type.examples.map((example) => (
                    <span
                      key={example}
                      className="rounded-full bg-slate-800/50 px-3 py-1 text-xs text-slate-400"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools & Services */}
      <section className="border-t border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="mb-4 text-center text-3xl font-bold text-slate-50 md:text-4xl">
            Everything You Need to Succeed
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-slate-400">
            A complete suite of tools and services for the entire game development lifecycle
          </p>
          
          <div className="grid gap-8 md:grid-cols-3">
            {tools.map((category) => (
              <div key={category.category}>
                <h3 className="mb-6 text-xl font-semibold text-green-400">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.items.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
                    >
                      <h4 className="font-semibold text-slate-50">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Showcase */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Games Made with Unity
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Join thousands of successful studios creating with Unity
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            "Hearthstone", "Cities: Skylines", "Subnautica", "Hades",
            "Monument Valley", "Outer Wilds", "Disco Elysium", "Valheim"
          ].map((game) => (
            <div
              key={game}
              className="flex items-center justify-center rounded-lg bg-gradient-to-br from-slate-800/30 to-slate-900/30 p-6"
            >
              <span className="text-sm font-medium text-slate-400">{game}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Resources Section */}
      <section className="border-t border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-50 md:text-4xl">
            Resources for Game Developers
          </h2>
          
          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/learn/game-development"
              className="group rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-6 transition-all hover:border-green-900/50"
            >
              <h3 className="text-lg font-semibold text-slate-50 group-hover:text-green-300">
                Learning Pathways
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Step-by-step courses for every skill level
              </p>
            </Link>
            
            <Link
              href="/community/game-dev"
              className="group rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-6 transition-all hover:border-green-900/50"
            >
              <h3 className="text-lg font-semibold text-slate-50 group-hover:text-green-300">
                Developer Community
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Connect with millions of Unity developers
              </p>
            </Link>
            
            <Link
              href="/assets"
              className="group rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/60 to-slate-900/20 p-6 transition-all hover:border-green-900/50"
            >
              <h3 className="text-lg font-semibold text-slate-50 group-hover:text-green-300">
                Asset Store
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Thousands of ready-made assets and tools
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-green-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Start Creating Your Game Today
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Join the millions of developers using Unity to bring their game ideas to life
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-started"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Download Unity
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              View Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}