import Link from 'next/link'

export default function Footer() {
  const footerLinks = {
    Products: [
      { name: 'Unity 6', href: '/products/unity-6' },
      { name: 'Engine', href: '/products/engine' },
      { name: 'Cloud Build', href: '/products/cloud-build' },
      { name: 'LiveOps', href: '/products/liveops' },
      { name: 'Insights', href: '/products/insights' },
    ],
    Solutions: [
      { name: 'Games', href: '/solutions/games' },
      { name: 'Film & Animation', href: '/solutions/film-animation' },
      { name: 'Digital Twins', href: '/solutions/digital-twins' },
      { name: 'Training & Simulation', href: '/solutions/training-simulation' },
    ],
    Resources: [
      { name: 'Learn', href: '/learn' },
      { name: 'Community', href: '/community' },
      { name: 'Documentation', href: '/docs' },
      { name: 'Asset Store', href: '/assets' },
      { name: 'Support', href: '/support' },
    ],
    Company: [
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact Sales', href: '/contact-sales' },
      { name: 'Partners', href: '/partners' },
      { name: 'Blog', href: '/blog' },
    ],
  }

  const socialLinks = [
    { name: 'Twitter', href: '#', icon: 'X' },
    { name: 'LinkedIn', href: '#', icon: 'in' },
    { name: 'YouTube', href: '#', icon: 'YT' },
    { name: 'Discord', href: '#', icon: 'D' },
  ]

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              xengine
            </Link>
            <p className="text-sm leading-6 text-gray-400 max-w-xs">
              Create and grow real-time 3D games, apps, and experiences for entertainment, film, automotive, architecture, and more.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-gray-300 transition-colors"
                >
                  <span className="sr-only">{item.name}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 text-xs hover:border-slate-600">
                    {item.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Products</h3>
                <ul role="list" className="mt-6 space-y-3">
                  {footerLinks.Products.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Solutions</h3>
                <ul role="list" className="mt-6 space-y-3">
                  {footerLinks.Solutions.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white">Resources</h3>
                <ul role="list" className="mt-6 space-y-3">
                  {footerLinks.Resources.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white">Company</h3>
                <ul role="list" className="mt-6 space-y-3">
                  {footerLinks.Company.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs leading-5 text-gray-400">
              &copy; 2024 xengine. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-xs text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/legal" className="text-xs text-gray-400 hover:text-white transition-colors">
                Legal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}