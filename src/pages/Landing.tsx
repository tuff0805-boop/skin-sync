import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Baby, Stethoscope, CheckCircle2, TrendingDown, Users, Star, ChevronRight } from 'lucide-react'
import React, { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const Spline = React.lazy(() => import('@splinetool/react-spline'))
const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const trustBadges = [
  {
    icon: Shield,
    title: 'TGA Listed',
    description: 'Registered with Australia\'s Therapeutic Goods Administration for proven safety and efficacy.',
  },
  {
    icon: Baby,
    title: 'Steroid-Free',
    description: 'No corticosteroids, no harsh chemicals. Safe for long-term use without side effects.',
  },
  {
    icon: Stethoscope,
    title: 'Safe from 2 Years',
    description: 'Clinically formulated for sensitive skin, suitable for children from 2 years old and up.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Take the Free Assessment',
    description: 'Answer 5 quick questions about your skin concern, symptoms, and history. Takes under 2 minutes.',
    color: 'bg-brand-light text-brand-navy',
  },
  {
    number: '02',
    title: 'Get Your Recommendation',
    description: 'Receive a personalised Graham\'s product match based on your specific skin profile and needs.',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    number: '03',
    title: 'Track Your Recovery',
    description: 'Log daily progress on your 30-day tracker with weekly photo check-ins and notes.',
    color: 'bg-purple-50 text-purple-700',
  },
]

const testimonials = [
  {
    name: 'Sarah L.',
    role: 'Mother of 2, Tampines',
    text: 'My 4-year-old had eczema on her arms for over a year. After 3 weeks on the Baby Cream, the redness reduced by more than half. Wish I\'d found this sooner.',
    days: 'Day 21',
    rating: 5,
  },
  {
    name: 'Marcus T.',
    role: 'Adult user, Jurong West',
    text: 'Tried cortisone for years but the flare-ups kept coming back. The Eczema & Psoriasis Cream is the first thing that\'s given me lasting relief without rebound.',
    days: 'Day 30',
    rating: 5,
  },
  {
    name: 'Priya K.',
    role: 'Rosacea sufferer, Buona Vista',
    text: 'The redness on my cheeks has calmed down significantly. The tracker really kept me accountable — seeing the progress day by day made such a difference.',
    days: 'Day 28',
    rating: 5,
  },
]

export default function Landing() {
  return (
    <div className="page-transition">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-screen text-white flex items-center bg-brand-navy">
        {/* Spline 3D background — lazy loaded, skipped on reduced motion */}
        <div className="absolute inset-0 z-0">
          {prefersReducedMotion ? (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-blue-50" />
          ) : (
            <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-blue-50" />}>
              <Spline
                scene="https://prod.spline.design/U0a9-ApBJkY50LNE/scene.splinecode"
                className="w-full h-full"
                style={{ width: '100%', height: '100%' }}
              />
            </Suspense>
          )}
        </div>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 z-10 bg-black/20" />
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 w-full">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white/20 text-white border-white/30 text-xs px-3 py-1">
              Powered by Graham's Natural Alternatives · StarHealth Singapore
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Singapore's Trusted{' '}
              <span className="text-blue-200">Eczema Relief</span>
              {' '}— Find Your Graham's Solution in 2 Minutes
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
              Graham's Natural Alternatives are TGA-listed, completely steroid-free, and proven safe from 2 years old.
              Get a personalised recommendation and track your 30-day recovery — all at no cost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="xl" variant="white" asChild>
                <Link to="/quiz">
                  Start Free Assessment
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button size="xl" variant="outline" className="border-white/50 text-white hover:bg-white/10" asChild>
                <Link to="/proof">See Real Results</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-brand-navy text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl md:text-3xl font-bold text-blue-200 mb-1">
                <Users className="w-5 h-5" />
                1 in 5
              </div>
              <p className="text-xs md:text-sm text-blue-200/80 leading-tight">Singapore children have eczema <span className="text-white/50">(National Skin Centre)</span></p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-2xl md:text-3xl font-bold text-blue-200 mb-1">
                <TrendingDown className="w-5 h-5" />
                50%
              </div>
              <p className="text-xs md:text-sm text-blue-200/80 leading-tight">Lower cost vs GP consultation (SGD 35–45 vs SGD 80–120)</p>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-200 mb-1">30 Days</div>
              <p className="text-xs md:text-sm text-blue-200/80 leading-tight">Recovery tracker with weekly photo check-ins</p>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-200 mb-1">2002</div>
              <p className="text-xs md:text-sm text-blue-200/80 leading-tight">Years trusted by families across Australia &amp; Asia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3">Why Graham's Natural Alternatives</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Safe. Certified. Effective.
            </h2>
            <p className="text-[#4A5568] max-w-xl mx-auto">
              Every Graham's product is formulated with nature-derived ingredients, backed by TGA registration, and designed for the most sensitive skin.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustBadges.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-brand-light rounded-2xl p-6 shadow-sm border border-brand-navy/20 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-6 h-6 text-brand-navy" />
                </div>
                <h3 className="font-semibold text-brand-navy text-lg mb-2">{title}</h3>
                <p className="text-[#4A5568] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3">Simple 3-Step Process</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              Your Path to Clearer Skin
            </h2>
            <p className="text-[#4A5568] max-w-xl mx-auto">
              From assessment to recovery, we guide you through every step with science-backed recommendations and daily accountability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(100%-1rem)] w-8 z-10">
                    <ChevronRight className="w-6 h-6 text-slate-300 mx-auto" />
                  </div>
                )}
                <div className="text-center">
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold`}>
                    {step.number}
                  </div>
                  <h3 className="font-semibold text-[#1A1A2E] text-lg mb-2">{step.title}</h3>
                  <p className="text-[#4A5568] text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button size="lg" asChild>
              <Link to="/quiz">
                Start My Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AI Guidance CTA */}
      <section className="py-10 px-4 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ background: 'linear-gradient(135deg, #EEF2F8, #F0FDF4)' }}
          >
            <div>
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2"
                style={{ background: '#1B3A6B' }}
              >
                NEW
              </span>
              <p className="font-bold text-base" style={{ color: '#1B3A6B' }}>
                AI Recovery Guidance — upload your weekly photo and get personalised usage recommendations
              </p>
            </div>
            <Button size="sm" asChild className="shrink-0">
              <Link to="/guidance">
                Try It Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social proof / Testimonials */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3">Real Singapore Families</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
              30-Day Recovery Stories
            </h2>
            <p className="text-[#4A5568] max-w-xl mx-auto">
              These results were logged on the Skin-Sync tracker by real users across Singapore. Individual results may vary.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-[#4A5568] text-sm leading-relaxed flex-1 italic mb-4">"{t.text}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <p className="font-semibold text-[#1A1A2E] text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">{t.days}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30-day tracker preview */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30">Free 30-Day Recovery Tracker</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                Track Your Skin's Journey, Day by Day
              </h2>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Accountability is the key to recovery. Our built-in tracker lets you log daily notes, upload progress photos at Day 0, 15, and 30, and visualise your improvement over the full month.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  '30-day grid with daily check-in prompts',
                  'Photo uploads for Day 0, 15 & 30 comparisons',
                  'Weekly motivational milestones',
                  'Anonymised results shared on the Proof Wall',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" />
                    <span className="text-blue-100 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" variant="white" asChild>
                <Link to="/quiz">
                  Get Started — It's Free
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            {/* Tracker visual preview */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/20">
              <p className="text-blue-200 text-xs font-semibold uppercase tracking-wide mb-4">Your 30-Day Journey Preview</p>
              <div className="grid grid-cols-6 gap-1.5 mb-4">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                  <div
                    key={day}
                    className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all
                      ${day <= 7 ? 'bg-blue-300 text-brand-navy font-bold' :
                        day <= 10 ? 'bg-white/30 text-white' : 'bg-white/10 text-blue-200'}`}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="bg-white/10 rounded-xl p-3 mt-2">
                <p className="text-xs text-blue-200 font-medium mb-1">Week 1 Complete ✓</p>
                <p className="text-xs text-blue-100">"Itching has reduced. Skin feels less inflamed after 7 days of consistent use."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4">
            Ready to Find Your Solution?
          </h2>
          <p className="text-[#4A5568] mb-8">
            Take the free 2-minute assessment and get a personalised Graham's product recommendation matched to your unique skin profile.
          </p>
          <Button size="xl" asChild>
            <Link to="/quiz">
              Start Free Skin Assessment
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <p className="text-xs text-slate-400 mt-4">No account required · Takes under 2 minutes · Results are instant</p>
        </div>
      </section>

      {/* Staff kiosk launch — subtle, footer-level */}
      <div className="bg-slate-50 border-t border-slate-100 py-3 px-4 text-center">
        <Link
          to="/kiosk"
          className="text-xs text-slate-300 hover:text-slate-500 transition-colors"
        >
          Staff: Launch Glasshouse Station →
        </Link>
      </div>
    </div>
  )
}
