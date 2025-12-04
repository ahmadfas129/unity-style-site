'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  const plans = [
    {
      name: 'Personal',
      price: 'Free',
      description: 'For individuals and small teams',
      features: [
        'Revenue or funding less than $100K',
        'All core xengine features',
        'xengine Cloud Build (1 concurrent build)',
        'xengine DevOps Version Control (3 users, 1GB)',
        'Community support',
      ],
      cta: 'Get Started',
      href: '/get-started',
      popular: false,
    },
    {
      name: 'Plus',
      price: '$399',
      period: '/year per seat',
      description: 'For growing teams and studios',
      features: [
        'Revenue or funding less than $200K',
        'All Personal features',
        'Splash screen customization',
        'xengine Cloud Build (3 concurrent builds)',
        'xengine DevOps Version Control (3 users, 25GB)',
        'Priority customer service',
      ],
      cta: 'Start Free Trial',
      href: '/get-started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$1,800',
      period: '/year per seat',
      description: 'For professionals and larger teams',
      features: [
        'No revenue or funding limits',
        'All Plus features',
        'Advanced cloud diagnostics',
        'xengine Cloud Build (unlimited builds)',
        'xengine DevOps Version Control (3 users, 25GB)',
        'Premium support and success resources',
        'Source code access',
      ],
      cta: 'Contact Sales',
      href: '/contact-sales',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For organizations with specific needs',
      features: [
        'Everything in Pro',
        'Custom terms and pricing',
        'Dedicated success manager',
        'Custom training programs',
        'Extended long-term support',
        'Build server licenses',
        'Priority bug fixing',
      ],
      cta: 'Contact Sales',
      href: '/contact-sales',
      popular: false,
    },
  ]

  const handleCheckout = async (planName: string) => {
    try {
      setLoadingPlan(planName)
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planName }),
      })

      const data = await res.json()

      if (!res.ok || !data.url) {
        console.error('Checkout failed', data.error || 'Unknown error')
        return
      }

      window.location.href = data.url as string
    } catch (error) {
      console.error('Error starting checkout', error)
    } finally {
      setLoadingPlan((current) => (current === planName ? null : current))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/30 via-blue-950/30 to-purple-950/30"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Choose Your Plan
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
              From hobbyists to enterprise teams, we have a plan that fits your needs
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border ${
                plan.popular
                  ? 'border-cyan-500 bg-gradient-to-b from-slate-900 to-slate-950'
                  : 'border-slate-800 bg-slate-900/50'
              } p-8`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-1 text-xs font-semibold text-white">
                  MOST POPULAR
                </div>
              )}
              <div>
                <h3 className="text-xl font-semibold text-slate-50">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-slate-50">{plan.price}</span>
                  {plan.period && <span className="text-sm text-slate-400">{plan.period}</span>}
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-400">
                      <svg
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.name === 'Plus' || plan.name === 'Pro' ? (
                  <button
                    type="button"
                    onClick={() => handleCheckout(plan.name)}
                    disabled={loadingPlan === plan.name}
                    className={`mt-8 block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-70'
                        : 'border border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-800/50 disabled:opacity-70'
                    }`}
                  >
                    {loadingPlan === plan.name ? 'Redirecting to secure checkout...' : 'Buy now'}
                  </button>
                ) : (
                  <Link
                    href={plan.href}
                    className={`mt-8 block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/25'
                        : 'border border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-800/50'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-y border-slate-800 bg-slate-900/20">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold text-slate-50 md:text-4xl">
            Compare Plans
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
            See which plan is right for your team
          </p>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="pb-4 pr-8 font-semibold text-slate-50">Features</th>
                  <th className="px-4 pb-4 text-center font-semibold text-slate-50">Personal</th>
                  <th className="px-4 pb-4 text-center font-semibold text-slate-50">Plus</th>
                  <th className="px-4 pb-4 text-center font-semibold text-slate-50">Pro</th>
                  <th className="px-4 pb-4 text-center font-semibold text-slate-50">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr>
                  <td className="py-4 pr-8 text-slate-400">Revenue cap</td>
                  <td className="px-4 py-4 text-center text-slate-400">$100K</td>
                  <td className="px-4 py-4 text-center text-slate-400">$200K</td>
                  <td className="px-4 py-4 text-center text-slate-400">Unlimited</td>
                  <td className="px-4 py-4 text-center text-slate-400">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-4 pr-8 text-slate-400">Cloud Build</td>
                  <td className="px-4 py-4 text-center text-slate-400">1 build</td>
                  <td className="px-4 py-4 text-center text-slate-400">3 builds</td>
                  <td className="px-4 py-4 text-center text-slate-400">Unlimited</td>
                  <td className="px-4 py-4 text-center text-slate-400">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-4 pr-8 text-slate-400">Support</td>
                  <td className="px-4 py-4 text-center text-slate-400">Community</td>
                  <td className="px-4 py-4 text-center text-slate-400">Priority</td>
                  <td className="px-4 py-4 text-center text-slate-400">Premium</td>
                  <td className="px-4 py-4 text-center text-slate-400">Dedicated</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-slate-50 md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-slate-50">Can I change plans later?</h3>
            <p className="mt-2 text-sm text-slate-400">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-50">Do you offer educational discounts?</h3>
            <p className="mt-2 text-sm text-slate-400">
              Yes, we offer free licenses for qualifying educational institutions and students.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-50">What payment methods do you accept?</h3>
            <p className="mt-2 text-sm text-slate-400">
              We accept all major credit cards, PayPal, and wire transfers for enterprise customers.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-50">Is there a free trial?</h3>
            <p className="mt-2 text-sm text-slate-400">
              Yes, Plus and Pro plans come with a 30-day free trial. No credit card required.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-950/50 via-blue-950/50 to-purple-950/50 p-12 text-center backdrop-blur">
          <h2 className="text-3xl font-bold text-slate-50 md:text-4xl">
            Ready to Start Building?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Join creators using xengine to bring their ideas to life
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/get-started"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:shadow-white/25"
            >
              Start Free
            </Link>
            <Link
              href="/contact-sales"
              className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-slate-500 hover:bg-slate-800/50"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}