import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

const NAVY = '#1B3A6B'
const NAVY_DARK = '#152D54'
const GREEN = '#16A34A'
const GREEN_DARK = '#15803D'

const STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  'Active Now':             { bg: '#DCFCE7', color: GREEN_DARK },
  'Planned — Week of 17 Jul': { bg: '#DBEAFE', color: '#1D4ED8' },
  'Planned — Month 2':     { bg: '#FEF9C3', color: '#854D0E' },
  'Phase 2 — Month 3':     { bg: '#F3E8FF', color: '#6B21A8' },
}

const communities = [
  {
    icon: '👥',
    color: '#1877F2',
    name: 'Eczema Support Group Singapore',
    platform: 'Facebook Group',
    size: '1,910+ members',
    description:
      "Singapore's most active eczema peer support community. Members actively share product recommendations and steroid-alternative solutions.",
    strategy:
      'Authentic product sharing post + Skin-Sync quiz link — zero ad spend required.',
    status: 'Planned — Week of 17 Jul',
  },
  {
    icon: '🔴',
    color: '#FF4500',
    name: 'TSW (Topical Steroid Withdrawal) Community',
    platform: 'Facebook / Reddit',
    size: 'Growing SG segment',
    description:
      'People actively stopping steroid creams and seeking alternatives. Highest urgency, highest willingness to try natural alternatives.',
    strategy:
      "Personal story format — founder of Skinshare SG recovered from TSW using natural products. Graham's positions as her recommended product.",
    status: 'Planned — Month 2',
  },
  {
    icon: '✨',
    color: '#E91E8C',
    name: 'Daily Vanity Singapore',
    platform: 'Editorial / Sponsored content',
    size: "Singapore's #1 beauty media platform",
    description:
      'Proven to distribute thousands of samples and drive walk-ins through sponsored educational stories with CTA to redeem samples.',
    strategy:
      "Sponsored editorial: Graham's as the steroid-alternative skincare solution — story format, not ad format.",
    status: 'Phase 2 — Month 3',
  },
  {
    icon: '📈',
    color: GREEN,
    name: 'Skin-Sync Proof Wall',
    platform: 'skin-sync-three.vercel.app/proof',
    size: 'Growing (pilot sampling this week)',
    description:
      'Our own community: real users documenting 30-day skin recovery journeys. Crowdsourced before-and-after evidence that competitors cannot replicate.',
    strategy:
      'Every sampling session participant becomes a proof wall contributor.',
    status: 'Active Now',
  },
]

const whyReasons = [
  {
    n: '1',
    title: 'Zero cost',
    body: 'Organic posts in eczema communities reach more qualified leads than paid Shopee ads — with higher trust and zero spend.',
  },
  {
    n: '2',
    title: 'Trust transfer',
    body: "When an eczema community member recommends Graham's, it carries the weight of peer recommendation, not advertising.",
  },
  {
    n: '3',
    title: 'Data generation',
    body: 'Every community interaction that drives a Skin-Sync quiz completion adds to the proof library for future retail pitches.',
  },
]

export default function Community() {
  const [assessmentCount, setAssessmentCount] = useState<number | null>(null)

  useEffect(() => {
    supabase
      .from('tracker_users')
      .select('*', { count: 'exact', head: true })
      .then(({ count }) => setAssessmentCount(count ?? 0))
  }, [])

  return (
    <div className="bg-white">
      {/* ── HERO ── */}
      <section
        className="py-20 px-4 text-center"
        style={{ background: 'linear-gradient(160deg, #EEF2F8 0%, #E8F5E9 100%)' }}
      >
        <div className="max-w-3xl mx-auto">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-6 text-white"
            style={{ background: GREEN }}
          >
            🤝 Community-Led Growth Strategy
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5" style={{ color: NAVY }}>
            Building Trust Inside the Communities{' '}
            <span style={{ color: GREEN }}>That Need Graham's Most</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Before advertising to the general public, we seed Graham's into Singapore's most trusted eczema communities
            — where word-of-mouth carries more weight than any campaign.
          </p>
        </div>
      </section>

      {/* ── COMMUNITY MAP ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3" style={{ color: NAVY }}>
            The Community Map
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
            Four communities, four strategies — sequenced from highest intent to broadest reach.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {communities.map((c) => {
              const s = STATUS_STYLES[c.status] ?? { bg: '#F1F5F9', color: '#475569' }
              return (
                <div
                  key={c.name}
                  className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Card header */}
                  <div className="px-6 py-4 flex items-center gap-4" style={{ background: c.color + '14' }}>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shrink-0"
                      style={{ background: c.color }}
                    >
                      {c.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base leading-tight" style={{ color: NAVY }}>
                        {c.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">{c.platform}</p>
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                      style={{ background: s.bg, color: s.color }}
                    >
                      {c.status}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="px-6 py-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold tracking-widest uppercase text-slate-400">Size</span>
                      <span className="text-sm font-semibold" style={{ color: NAVY }}>{c.size}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{c.description}</p>
                    <div
                      className="rounded-xl px-4 py-3 text-sm leading-relaxed"
                      style={{ background: '#F8FAFB', borderLeft: `3px solid ${c.color}` }}
                    >
                      <span className="font-semibold text-slate-700">Strategy: </span>
                      <span className="text-slate-500">{c.strategy}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── SAMPLING SESSION TRACKER ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3" style={{ color: NAVY }}>
            Sampling Session Tracker
          </h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
            Live data from Skin-Sync — every quiz completion represents a qualified eczema sufferer reached.
          </p>

          {/* Live counter */}
          <div
            className="rounded-3xl p-10 text-center text-white mb-8"
            style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY_DARK})` }}
          >
            <p className="text-lg font-medium text-blue-200 mb-2">People who have completed the Skin-Sync assessment</p>
            <div className="text-7xl font-black tabular-nums mb-2">
              {assessmentCount === null ? '—' : assessmentCount.toLocaleString()}
            </div>
            <p className="text-blue-300 text-sm">Live · Supabase tracker_users table</p>
          </div>

          {/* Session plan */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold" style={{ color: NAVY }}>Pilot Sampling Session — This Week</h3>
              <span
                className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                style={{ background: GREEN }}
              >
                Active Now
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
              {[
                { label: 'Target participants', value: '20 minimum' },
                { label: 'Location', value: 'MRT interchange / void deck / community centre' },
                { label: 'Condition distribution', value: 'Logged via Skin-Sync quiz' },
                { label: 'Steroid-alternative interest', value: 'Tracked per participant' },
              ].map((item) => (
                <div key={item.label} className="px-6 py-5">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY COMMUNITY BEFORE ADVERTISING ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10" style={{ color: NAVY }}>
            Why Community Before Advertising
          </h2>

          {/* Quote */}
          <blockquote
            className="rounded-2xl px-8 py-7 mb-10 border-l-4 text-white"
            style={{ background: NAVY, borderColor: GREEN }}
          >
            <p className="text-lg leading-relaxed italic text-blue-100 mb-3">
              "Singaporean beauty shoppers prioritise quality and effectiveness. They're extremely discerning and
              quality-conscious — gone are the days where brands can apply general marketing terms and hope for the best."
            </p>
            <footer className="text-blue-300 text-sm">— Cosmeticsdesign-asia.com, May 2024</footer>
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyReasons.map((r) => (
              <div key={r.n} className="bg-slate-50 rounded-2xl p-7">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white mb-4"
                  style={{ background: GREEN }}
                >
                  {r.n}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: NAVY }}>{r.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MUMMYBRAND CASE STUDY ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8" style={{ color: NAVY }}>
            The Mummybrand Playbook
          </h2>
          <div className="bg-white rounded-2xl border-2 p-8 shadow-sm" style={{ borderColor: '#DBEAFE' }}>
            <div className="flex items-start gap-4 mb-5">
              <div className="text-4xl">📖</div>
              <div>
                <h3 className="font-bold text-lg" style={{ color: NAVY }}>How Mummybrand Did It</h3>
                <p className="text-sm text-slate-400">Singapore eczema skincare case study</p>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Singapore eczema skincare brand Mummybrand grew entirely through Instagram community building and TSW group
              engagement before entering specialty retail — proving the community-first pathway works in Singapore's
              eczema market.
            </p>

            {/* Pathway visual */}
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-0 mb-6">
              {['Instagram community', 'TSW group engagement', 'Specialty retail', 'Mainstream'].map((step, i, arr) => (
                <div key={step} className="flex items-center gap-2 flex-1">
                  <div
                    className="flex-1 rounded-xl px-3 py-2.5 text-center text-xs font-semibold text-white"
                    style={{ background: `hsl(${210 + i * 15}, 60%, ${40 + i * 5}%)` }}
                  >
                    {step}
                  </div>
                  {i < arr.length - 1 && <span className="text-slate-400 font-bold text-lg shrink-0">→</span>}
                </div>
              ))}
            </div>

            <div
              className="rounded-xl px-5 py-4 text-sm leading-relaxed"
              style={{ background: '#DCFCE7', borderLeft: `4px solid ${GREEN}` }}
            >
              <span className="font-bold" style={{ color: GREEN_DARK }}>Graham's advantage: </span>
              <span className="text-slate-600">
                Same pathway available, plus a TGA listing and Skin-Sync as competitive advantages Mummybrand lacks —
                giving retailers a higher-evidence argument than any community brand alone.
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
