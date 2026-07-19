import { CheckCircle2, Sparkles, TrendingUp, Users, Calendar, AlertCircle, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

const features = [
  {
    icon: Calendar,
    title: 'Monthly Subscription',
    description:
      "Customers receive their recommended Graham's Natural product automatically each month at a reduced price. No re-ordering, no running out — consistent treatment for conditions like eczema that require ongoing management.",
    badge: 'Core Benefit',
    color: '#1B3A6B',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description:
      "Each subscriber gets access to the Skin-Sync 30-day tracker integrated with their subscription. Monthly summaries sent via email show skin improvement over time, reinforcing the product's effectiveness and reducing churn.",
    badge: 'Retention Driver',
    color: '#16A34A',
  },
  {
    icon: Sparkles,
    title: 'Long-Term Reviews',
    description:
      'At 30, 90, and 180 days, the system prompts members to submit a progress review. These time-gated reviews generate more credible social proof than point-of-purchase reviews and power the Results Wall on Skin-Sync.',
    badge: 'Social Proof Engine',
    color: '#7C3AED',
  },
  {
    icon: Users,
    title: 'Community Access',
    description:
      'Members join a private Telegram or WhatsApp group for people managing eczema and sensitive skin in Singapore. StarHealth can use this group for early product trials, feedback loops, and direct-to-consumer brand building.',
    badge: 'Community',
    color: '#D97706',
  },
]

const tiers = [
  {
    name: 'Basic',
    price: 'Free',
    frequency: '',
    description: 'Get started with Skin-Sync tools after a one-time product purchase.',
    features: [
      'Skin-Sync diagnostic quiz',
      '30-day recovery tracker',
      'Results wall access',
      'No discount',
    ],
    cta: 'Current Model',
    highlighted: false,
    accentColor: '#64748B',
  },
  {
    name: 'Member',
    price: 'SGD 15',
    frequency: '/ month',
    description: 'Permanent product discount plus enhanced tracking and reminders.',
    features: [
      '10% permanent discount on all products',
      'Priority access to new product launches',
      'Monthly skin check-in reminders',
      '30-day tracking with monthly email summaries',
    ],
    cta: 'Proposed Tier',
    highlighted: true,
    accentColor: '#1B3A6B',
  },
  {
    name: 'Pro Member',
    price: 'SGD 25',
    frequency: '/ month',
    description: 'Maximum discount with verified review credentials and direct support.',
    features: [
      '15% permanent discount on all products',
      'Everything in Member tier',
      'Early access to bundles and limited editions',
      'Verified review badge (Shopee & Google)',
      'Direct WhatsApp support with StarHealth team',
    ],
    cta: 'Proposed Tier',
    highlighted: false,
    accentColor: '#7C3AED',
  },
]

const ltvData = [
  {
    label: 'Non-Member',
    ltv: 87.50,
    multiplier: '1×',
    sub: 'Buys 2–3 times, then churns',
    color: '#64748B',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    barWidth: '16%',
  },
  {
    label: 'Member',
    ltv: 453.53,
    multiplier: '5.2×',
    sub: 'SGD 180 subscription + SGD 273.53 product revenue',
    color: '#1B3A6B',
    bg: 'bg-brand-light',
    border: 'border-brand-navy/30',
    barWidth: '81%',
  },
  {
    label: 'Pro Member',
    ltv: 558.53,
    multiplier: '6.4×',
    sub: 'SGD 300 subscription + SGD 258.53 product revenue',
    color: '#7C3AED',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    barWidth: '100%',
  },
]

export default function Membership() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Disclaimer banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-amber-700">
            <strong>Strategic Proposal Only.</strong> This page presents a proposed membership model for StarHealth Singapore's consideration. No subscription product currently exists. Pricing, features, and timelines are indicative and subject to leadership approval before any launch.
          </p>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-navy to-blue-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">
            Strategic Proposal · StarHealth Singapore
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Graham's Skin Recovery Membership
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed mb-6">
            A proposal to convert one-time buyers into long-term members — building recurring revenue,
            deeper product outcomes, and a community of brand advocates in Singapore.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-blue-300">
            <span>Recurring revenue</span>
            <span>·</span>
            <span>5–6× LTV uplift</span>
            <span>·</span>
            <span>Community-led growth</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-14">

        {/* Feature cards */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2 text-center">What membership includes</h2>
          <p className="text-[#4A5568] text-center mb-8 max-w-xl mx-auto">
            Four pillars that turn a product into a programme — and a customer into an advocate.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {features.map((f) => (
              <Card key={f.title} className="border-slate-100">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: `${f.color}18` }}>
                      <f.icon className="w-5 h-5" style={{ color: f.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="font-semibold text-[#1A1A2E]">{f.title}</h3>
                        <Badge variant="secondary" className="text-xs">{f.badge}</Badge>
                      </div>
                      <p className="text-sm text-[#4A5568] leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing table */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2 text-center">Proposed pricing tiers</h2>
          <p className="text-[#4A5568] text-center mb-8 max-w-xl mx-auto">
            Discount tiers confirmed by CEO. All tiers labelled <strong>Proposed</strong> — subject to final leadership sign-off before any customer-facing launch.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={tier.highlighted ? 'border-brand-navy shadow-lg ring-2 ring-brand-navy' : 'border-slate-100'}
              >
                <CardContent className="pt-6">
                  {tier.highlighted && (
                    <Badge className="mb-3 bg-brand-navy text-white">Recommended Tier</Badge>
                  )}
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-0.5">{tier.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-2xl font-bold" style={{ color: tier.accentColor }}>{tier.price}</span>
                    <span className="text-[#4A5568] text-sm pb-0.5">{tier.frequency}</span>
                  </div>
                  <p className="text-sm text-[#4A5568] mb-5 leading-relaxed">{tier.description}</p>
                  <ul className="space-y-2.5 mb-6">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: tier.accentColor }} />
                        <span className="text-[#1A1A2E]">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div
                    className="w-full text-center py-2 px-4 rounded-xl text-sm font-medium border-2"
                    style={
                      tier.highlighted
                        ? { borderColor: tier.accentColor, color: tier.accentColor, background: '#EEF2F8' }
                        : { borderColor: '#E2E8F0', color: '#94A3B8', background: '#fff' }
                    }
                  >
                    {tier.cta}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-slate-400 text-center mt-4">
            * All prices in SGD. Discount applies to full-priced Graham's Natural Alternatives products purchased through StarHealth channels.
          </p>
        </section>

        {/* Business case section */}
        <section className="rounded-2xl overflow-hidden border border-slate-200">
          {/* Section header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-6">
            <Badge className="mb-3 bg-white/20 text-white border-white/30">Board-Level Analysis</Badge>
            <h2 className="text-2xl font-bold text-white mb-1">The Business Case</h2>
            <p className="text-slate-300 text-sm">
              Why a 10–15% product discount is the highest-ROI retention investment StarHealth can make.
            </p>
          </div>

          <div className="bg-slate-50 px-8 py-8 space-y-8">

            {/* Assumptions */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Model Assumptions</h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { label: 'Avg. product price', value: 'SGD 35' },
                  { label: 'Purchase frequency', value: '8.7× / year' },
                  { label: 'Non-member churn', value: 'After 2–3 purchases' },
                ].map((a) => (
                  <div key={a.label} className="bg-white rounded-xl border border-slate-200 px-4 py-3">
                    <p className="text-xs text-slate-500 mb-0.5">{a.label}</p>
                    <p className="font-bold text-slate-800">{a.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* LTV comparison bars */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-5">Annual Customer LTV by Tier</h3>
              <div className="space-y-4">
                {ltvData.map((row) => (
                  <div key={row.label} className={`rounded-xl border p-5 ${row.bg} ${row.border}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="font-bold text-slate-800">{row.label}</span>
                        <span
                          className="ml-2 text-xs font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ background: row.color }}
                        >
                          {row.multiplier} LTV
                        </span>
                      </div>
                      <span className="text-2xl font-bold" style={{ color: row.color }}>
                        SGD {row.ltv.toFixed(2)}
                      </span>
                    </div>
                    {/* Bar */}
                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: row.barWidth, background: row.color }}
                      />
                    </div>
                    <p className="text-xs text-slate-500">{row.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Breakdown cards */}
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Revenue Breakdown</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {/* Member breakdown */}
                <div className="bg-white rounded-xl border border-brand-navy/20 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-brand-navy">Member — SGD 15/mo</h4>
                    <Badge className="bg-brand-light text-brand-navy border-brand-navy/20">5.2× LTV</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    {[
                      { label: 'Annual subscription', value: 'SGD 180.00', note: 'SGD 15 × 12 months' },
                      { label: 'Product purchases (10% off)', value: 'SGD 273.53', note: '8.7 × SGD 35 × 0.90' },
                      { label: 'Discount cost to StarHealth', value: '−SGD 30.45', note: 'SGD 3.50 × 8.7 purchases', negative: true },
                    ].map((r) => (
                      <div key={r.label} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                        <div>
                          <p className={r.negative ? 'text-red-600 font-medium' : 'text-slate-700'}>{r.label}</p>
                          <p className="text-xs text-slate-400">{r.note}</p>
                        </div>
                        <span className={`font-bold ${r.negative ? 'text-red-600' : 'text-slate-800'}`}>{r.value}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 mt-1">
                      <span className="font-bold text-brand-navy">Total Annual LTV</span>
                      <span className="text-xl font-bold text-brand-navy">SGD 453.53</span>
                    </div>
                  </div>
                </div>

                {/* Pro Member breakdown */}
                <div className="bg-white rounded-xl border border-purple-200 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-purple-700">Pro Member — SGD 25/mo</h4>
                    <Badge className="bg-purple-50 text-purple-700 border-purple-200">6.4× LTV</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    {[
                      { label: 'Annual subscription', value: 'SGD 300.00', note: 'SGD 25 × 12 months' },
                      { label: 'Product purchases (15% off)', value: 'SGD 258.53', note: '8.7 × SGD 35 × 0.85' },
                      { label: 'Discount cost to StarHealth', value: '−SGD 45.68', note: 'SGD 5.25 × 8.7 purchases', negative: true },
                    ].map((r) => (
                      <div key={r.label} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                        <div>
                          <p className={r.negative ? 'text-red-600 font-medium' : 'text-slate-700'}>{r.label}</p>
                          <p className="text-xs text-slate-400">{r.note}</p>
                        </div>
                        <span className={`font-bold ${r.negative ? 'text-red-600' : 'text-slate-800'}`}>{r.value}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 mt-1">
                      <span className="font-bold text-purple-700">Total Annual LTV</span>
                      <span className="text-xl font-bold text-purple-700">SGD 558.53</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Callout box */}
            <div className="rounded-xl border-l-4 border-brand-navy bg-white px-6 py-5">
              <p className="font-bold text-brand-navy mb-2">The core insight</p>
              <p className="text-slate-700 text-sm leading-relaxed">
                By offering a 10–15% discount on products, StarHealth sacrifices roughly <strong>SGD 3–5 per purchase</strong>.
                In return, a churned customer worth <strong>SGD 87.50</strong> becomes a loyal member worth <strong>SGD 453–558 annually</strong>.
                The discount pays for itself within the first month of retained membership — and every subsequent month is pure incremental revenue that would otherwise not exist.
              </p>
            </div>

          </div>
        </section>

        {/* Call to action for internal use */}
        <section className="bg-gradient-to-br from-brand-navy to-blue-900 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to pilot this?</h2>
          <p className="text-blue-200 mb-6 max-w-xl mx-auto text-sm leading-relaxed">
            The Skin-Sync platform already has the technical foundation — tracker, quiz, proof wall, and Supabase backend.
            A pilot with 50 members can be launched within 2–4 weeks with minimal additional build.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" className="bg-white text-brand-navy hover:bg-blue-50" asChild>
              <Link to="/tracker">View 30-Day Tracker</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link to="/proof">See Results Wall <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border border-amber-200 rounded-xl bg-amber-50 p-5">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800 mb-1">Strategic Proposal — Not a Live Product</h3>
              <p className="text-sm text-amber-700 leading-relaxed">
                This page is a strategic concept proposal prepared by the Skin-Sync project team for StarHealth Singapore's internal review. No subscription, billing, or membership product currently exists. LTV figures are modelled estimates based on stated assumptions and comparable DTC skincare categories — they are not financial projections or guarantees. All pricing, tier structures, and features require approval by StarHealth leadership before any customer-facing launch.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
