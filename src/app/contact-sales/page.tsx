export default function ContactSalesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/30 via-blue-950/30 to-cyan-950/30" />
        <div className="relative mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-slate-50 md:text-6xl lg:text-7xl">
              Talk to xengine sales
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              Tell us about your team, requirements, and goals so we can recommend the right plan and services.
            </p>
          </div>
        </div>
      </section>

      {/* Simple form layout (non-functional placeholder) */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
            <h2 className="text-xl font-semibold text-slate-50">Contact details</h2>
            <p className="mt-3 text-sm text-slate-400">
              Submit this form and a Unity representative will get back to you.
            </p>

            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Work email
                </label>
                <div className="mt-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-500">
                  you@example.com
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Company name
                </label>
                <div className="mt-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-500">
                  Your studio or organization
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Team size
                </label>
                <div className="mt-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-slate-500">
                  1–5, 6–20, 21–100, 100+
                </div>
              </div>
            </div>

            <button className="mt-8 w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-cyan-500/25">
              Submit request
            </button>
          </div>

          <div className="space-y-6 text-sm text-slate-300">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <h3 className="text-base font-semibold text-slate-50">How we can help</h3>
              <ul className="mt-4 space-y-2 list-disc list-inside text-slate-400">
                <li>Choose between Pro and Enterprise plans</li>
                <li>Estimate license counts and cloud usage</li>
                <li>Discuss training and onboarding options</li>
                <li>Plan for long-term support and governance</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <h3 className="text-base font-semibold text-slate-50">Already a customer?</h3>
            <p className="mt-3 text-slate-400">
                For billing questions or technical support, sign in to your xengine account to open a support ticket.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
