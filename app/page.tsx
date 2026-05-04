export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Stripe Dunning
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Recover Failed Payments with{' '}
          <span className="text-[#58a6ff]">Smarter Dunning Emails</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A/B test email templates and send timing to maximize recovery rates on failed Stripe payments — no guesswork, just data.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Recovering Payments — $15/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. Connects to your existing Stripe account.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: '3×', label: 'Average recovery rate improvement' },
            { stat: '5 min', label: 'Setup with Stripe webhooks' },
            { stat: 'A/B', label: 'Test templates & send timing' },
          ].map(({ stat, label }) => (
            <div key={stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-bold text-[#58a6ff] mb-1">{stat}</div>
              <div className="text-sm text-[#8b949e]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            'Stripe webhook integration in minutes',
            'Visual email template editor',
            'Schedule follow-ups at optimal intervals',
            'Real-time recovery analytics dashboard',
            'Segment by plan, MRR, or failure reason',
            'Automatic winner promotion for A/B tests',
          ].map((f) => (
            <li key={f} className="flex items-start gap-3 bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-3 text-sm">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              'Unlimited A/B test variants',
              'Full analytics & recovery reports',
              'Stripe webhook integration',
              'Email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to Stripe?',
              a: 'You add a webhook endpoint to your Stripe dashboard. We listen for payment_intent.payment_failed and invoice.payment_failed events to trigger your dunning sequences automatically.',
            },
            {
              q: 'What does A/B testing dunning emails mean?',
              a: 'You create multiple email variants — different subject lines, copy, or CTAs — and we split failed payments between them. After enough data, you see which variant recovers more customers.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel from your billing portal at any time. Your Stripe webhook will stop receiving events from us immediately.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Stripe Dunning Email Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
