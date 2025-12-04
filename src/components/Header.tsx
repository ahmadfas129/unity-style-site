'use client'

import Link from 'next/link'
import Image from 'next/image'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useI18n } from '@/i18n/I18nProvider'
import { SUPPORTED_LANGUAGES } from '@/i18n/config'
type HeaderUser = {
  id: number
  email: string
  name: string | null
}

export default function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const { lang, setLang, t } = useI18n()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [user, setUser] = useState<HeaderUser | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (!res.ok) return
        const data: { user: HeaderUser | null } = await res.json()
        setUser(data.user)
      } catch (error) {
        console.error('Failed to load current user', error)
      }
    }

    load()
  }, [pathname])

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' })
      setUser(null)
      router.push('/')
      router.refresh()
    } catch (error) {
      console.error('Sign out failed', error)
    }
  }

  const navigation = [
    {
      name: t('nav.products'),
      href: '/products',
      dropdown: [
        { name: 'Unity 6', href: '/products/unity-6' },
        { name: 'Engine', href: '/products/engine' },
        { name: 'Cloud Build', href: '/products/cloud-build' },
        { name: 'LiveOps', href: '/products/liveops' },
        { name: 'Insights', href: '/products/insights' },
      ],
    },
    {
      name: t('nav.solutions'),
      href: '/solutions',
      dropdown: [
        { name: 'Games', href: '/solutions/games' },
        { name: 'Film & Animation', href: '/solutions/film-animation' },
        { name: 'Digital Twins', href: '/solutions/digital-twins' },
        { name: 'Training & Simulation', href: '/solutions/training-simulation' },
      ],
    },
    { name: t('nav.learn'), href: '/learn' },
    { name: t('nav.community'), href: '/community' },
    { name: t('nav.pricing'), href: '/pricing' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center">
              <Image
                src="/XENGINE.bmg.png"
                alt="X Engine logo"
                width={120}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className="text-sm font-semibold leading-6 text-gray-300 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
                {item.dropdown && (
                  <div className="absolute left-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                    <div className="rounded-lg bg-slate-900 shadow-lg ring-1 ring-black ring-opacity-5">
                      <div className="py-2">
                        {item.dropdown.map((dropItem) => (
                          <Link
                            key={dropItem.name}
                            href={dropItem.href}
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-800 hover:text-white transition-colors"
                          >
                            {dropItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
            {/* Language selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLanguageMenuOpen((open) => !open)}
                className="flex items-center gap-x-2 rounded-full border border-slate-700 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-slate-600 hover:bg-slate-800/50 transition-all"
              >
                <span className="text-sm">🌐</span>
                <span className="uppercase">{lang}</span>
                <svg className="h-3 w-3 text-slate-400" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M6 8L10 12L14 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {languageMenuOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-lg bg-slate-900 shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                  <div className="max-h-64 overflow-y-auto py-1 text-xs">
                    {SUPPORTED_LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code)
                          setLanguageMenuOpen(false)
                        }}
                        className={`flex w-full items-center justify-between px-3 py-1.5 text-left hover:bg-slate-800 ${
                          lang === item.code ? 'text-cyan-300' : 'text-slate-200'
                        }`}
                      >
                        <span>{item.label}</span>
                        {lang === item.code && <span className="text-[10px]">●</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/admin/login"
              className="rounded-full border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-300 hover:border-amber-400 hover:bg-amber-500/10 transition-all"
            >
              {t('nav.admin')}
            </Link>

            {user ? (
              <div className="relative flex items-center gap-x-3">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((open) => !open)}
                  className="flex items-center gap-x-2 rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:border-slate-600 hover:bg-slate-800/50 transition-all"
                >
                  <span className="flex flex-col text-left">
                    <span className="text-xs text-slate-400">Account</span>
                    <span className="text-sm text-slate-100 truncate max-w-[140px]">
                      {user.name || user.email}
                    </span>
                  </span>
                  <svg
                    className="h-4 w-4 text-slate-400"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 8L10 12L14 8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-lg bg-slate-900 shadow-lg ring-1 ring-black ring-opacity-5">
                    <div className="py-1">
                      <Link
                        href="/account"
                        className="block px-4 py-2 text-sm text-gray-300 hover:bg-slate-800 hover:text-white"
                        onClick={() => setAccountMenuOpen(false)}
                      >
                        Account
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          await handleSignOut()
                          setAccountMenuOpen(false)
                        }}
                        className="block w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-slate-800 hover:text-red-300"
                      >
                        Log out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/sign-up"
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/25 transition-all"
                >
                  Sign up
                </Link>
                <Link
                  href="/sign-in"
                  className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:border-slate-600 hover:bg-slate-800/50 transition-all"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="space-y-1 pb-3 pt-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-slate-800 hover:text-white rounded-md"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.dropdown && (
                    <div className="ml-4 space-y-1">
                      {item.dropdown.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          href={dropItem.href}
                          className="block px-3 py-2 text-sm text-gray-400 hover:bg-slate-800 hover:text-white rounded-md"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="border-t border-slate-800 pt-4">
                {user ? (
                  <>
                    <div className="px-3 py-2 text-base text-gray-300">
                      Logged in as{' '}
                      <span className="font-semibold">{user.name || user.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await handleSignOut()
                        setMobileMenuOpen(false)
                      }}
                      className="block w-full px-3 py-2 text-left text-base font-medium text-gray-300 hover:bg-slate-800 hover:text-white rounded-md"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/sign-up"
                      className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-slate-800 hover:text-white rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign up
                    </Link>
                    <Link
                      href="/sign-in"
                      className="block px-3 py-2 text-base font-medium text-gray-300 hover:bg-slate-800 hover:text-white rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign in
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}