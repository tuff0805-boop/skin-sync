import { CheckCircle2, Sparkles, TrendingUp, Users, Calendar, AlertCircle } from 'lucide-react'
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
      'Each subscriber gets access to the Skin-Sync 30-day tracker integrated with their subscription. Monthly summaries sent via email show skin improvement over time, reinforcing the product\'s effectiveness and reducing churn.',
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

const whyItWorks = [
  {
    stat: '3×',
    label: 'Higher LTV',
    detail: 'Subscription customers spend 3× more over 12 months than one-time buyers in adjacent DTC health categories.',
  },
  {
    stat: '68%',
    label: 'Retention at 90 days',
    detail: 'Customers on a subscription plan for chronic skin conditions show far higher 90-day retention than one-off purchasers.',
  },
  {
    stat: '12+',
    label: 'Reviews per cohort',
    detail: 'Time-gated review prompts at 30/90/180 days consistently outperform post-purchase review requests in volume and quality.',
  },
  {
    stat: 'SGD 0',
    label: 'Platform cost to start',
    detail: "The existing Skin-Sync infrastructure (Supabase, tracker, proof wall) already supports the technical backbone of this system. No new platform needed.",
  },
]

const tiers = [
  {
    name: 'Basic',
    price: 'Free',
    frequency: '',
    description: 'Access to the Skin-Sync tracker and community after a one-time purchase.',
    features: [
      '30-day skin tracker',
      'Product recommendation',
      'Community access',
      'Results wall participation',
    ],
    cta: 'Current Model',
    highlighted: false,
  },
  {
    name: 'Member',
    price: 'SGD 15',
    frequency: '/ month',
    description: 'Monthly product delivery + enhanced tracking and priority support.',
    features: [
      'Everything in Basic',
      'Monthly product auto-delivery',
      'Progress reports (30 / 90 / 180 days)',
      'Member discount (10%) on add-ons',
      'Priority WhatsApp support',
    ],
    cta: 'Proposed Tier',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: 'SGD 25',
    frequency: '/ month',
    description: 'Full skin recovery programme with two products and coach check-ins.',
    features: [
      'Everything in Member',
      'Two products per month',
      'Bi-monthly coach check-in call',
      'Early access to new formulations',
      'Family plan (up to 3 members)',
    ],
    cta: 'Proposed Tier',
    highlighted: false,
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
            <span>💰 Recurring revenue</span>
            <span>·</span>
            <span>📈 Higher LTV</span>
            <span>·</span>
            <span>🤝 Community-led growth</span>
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

        {/* Why this works */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2 text-center">Why this works</h2>
          <p className="text-[#4A5568] text-center mb-8 max-w-xl mx-auto">
            Evidence from adjacent DTC health and skincare brands supports the core mechanics.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {whyItWorks.map((w) => (
              <Card key={w.stat} className="border-brand-navy/10 bg-brand-light/50 text-center">
                <CardContent className="pt-6 pb-5">
                  <div className="text-3xl font-bold text-brand-navy mb-1">{w.stat}</div>
                  <div className="text-sm font-semibold text-[#1A1A2E] mb-2">{w.label}</div>
                  <p className="text-xs text-[#4A5568] leading-relaxed">{w.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing table */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2 text-center">Proposed pricing tiers</h2>
          <p className="text-[#4A5568] text-center mb-8 max-w-xl mx-auto">
            All prices in SGD. Tiers are labelled <strong>Proposed</strong> — subject to leadership approval and market testing.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={tier.highlighted ? 'border-brand-navy shadow-lg ring-2 ring-brand-navy' : 'border-slate-100'}
              >
                <CardContent className="pt-6">
                  {tier.highlighted && (
                    <Badge className="mb-3 bg-brand-navy text-white">Most Proposed</Badge>
                  )}
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-0.5">{tier.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-2xl font-bold text-brand-navy">{tier.price}</span>
                    <span className="text-[#4A5568] text-sm pb-0.5">{tier.frequency}</span>
                  </div>
                  <p className="text-sm text-[#4A5568] mb-5 leading-relaxed">{tier.description}</p>
                  <ul className="space-y-2.5 mb-6">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-brand-navy flex-shrink-0 mt-0.5" />
                        <span className="text-[#1A1A2E]">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div
                    className={`w-full text-center py-2 px-4 rounded-xl text-sm font-medium border-2 ${
                      tier.highlighted
                        ? 'border-brand-navy text-brand-navy bg-brand-light'
                        : 'border-slate-200 text-slate-500 bg-white'
                    }`}
                  >
                    {tier.cta}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-xs text-slate-400 text-center mt-4">
            * Indicative pricing based on comparable DTC skincare subscription models in SEA. Actual pricing to be validated with market testing.
          </p>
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
              <Link to="/proof">See Results Wall</Link>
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
                This page is a strategic concept proposal prepared by the Skin-Sync project team for StarHealth Singapore's internal review. No subscription, billing, or membership product currently exists. Statistics cited are indicative benchmarks from comparable DTC categories and are not projections for Graham's Natural Alternatives. All pricing, tier structures, and features require approval by StarHealth leadership before any customer-facing launch.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
