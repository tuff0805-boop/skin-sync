const NAVY = '#1B3A6B'
const NAVY_DARK = '#152D54'
const GREEN = '#16A34A'
const GREEN_DARK = '#15803D'

const STATUS_STYLES: Record<string, { bg: string; color: string }> = {
  'Active':                { bg: '#DCFCE7', color: GREEN_DARK },
  'Launching':             { bg: '#DBEAFE', color: '#1D4ED8' },
  'In Discussion':         { bg: '#FEF9C3', color: '#854D0E' },
  'Pending Documentation': { bg: '#FEE2E2', color: '#991B1B' },
  'Pending Authorisation': { bg: '#F3E8FF', color: '#6B21A8' },
  'Phase 3 Target':        { bg: '#F1F5F9', color: '#475569' },
}

const channels = [
  {
    icon: '🛒',
    color: '#EE4D2D',
    name: 'Shopee',
    stat: '2.1M monthly active SG users',
    why: 'Top beauty platform in SEA, 73% of online beauty sales',
    status: 'Active',
  },
  {
    icon: '🟠',
    color: '#F57C00',
    name: 'Lazada',
    stat: '1.2M monthly SG users',
    why: 'Second-largest platform, strong health category',
    status: 'Launching',
  },
  {
    icon: '🌿',
    color: GREEN,
    name: 'Skinshare SG',
    stat: '5,000+ eczema community members',
    why: 'Specialist eczema curator, stocks at NSC Pharmacy, founder is TSW survivor — perfect brand alignment',
    status: 'In Discussion',
  },
  {
    icon: '📦',
    color: '#FF9900',
    name: 'Amazon.sg',
    stat: 'Growing health category',
    why: 'Premium positioning, international trust signal, TGA documentation required',
    status: 'Pending Documentation',
  },
  {
    icon: '🌱',
    color: '#5A9B4A',
    name: 'iHerb',
    stat: 'Global natural wellness, ships to SG',
    why: 'Health-conscious buyers, existing eczema category, requires Graham\'s Australia authorisation',
    status: 'Pending Authorisation',
  },
  {
    icon: '🏪',
    color: '#0066CC',
    name: 'Guardian / Watsons / Unity',
    stat: '130+ outlets in Singapore',
    why: 'Phase 3 target: approach with Shopee data + Skinshare track record as evidence',
    status: 'Phase 3 Target',
  },
]

const phases = [
  {
    label: 'Phase 1 — Now',
    color: NAVY,
    items: [
      'Shopee (Active) — starhealth.com.sg/shopee',
      'Lazada (Launching) — cross-listing all Graham\'s SKUs',
      'Skinshare SG (Partnership proposal) — specialist eczema retailer with 5,000+ community members',
    ],
  },
  {
    label: 'Phase 2 — Month 3–6',
    color: '#2563EB',
    items: [
      'Amazon.sg — subject to TGA documentation',
      'Qoo10 — cross-listing',
      'Eczema community seeding (Facebook, TSW groups)',
    ],
  },
  {
    label: 'Phase 3 — Month 6–12',
    color: GREEN,
    items: [
      'iHerb — subject to Graham\'s Australia authorisation',
      'Guardian / Watsons — armed with Shopee + Skinshare data',
      'National Skin Centre Pharmacy — via Skinshare SG partnership',
    ],
  },
]

const whyCards = [
  {
    icon: '🏗️',
    title: 'Distribution before activation',
    body: 'StarHealth CEO confirmed: roadshows only work when buy points exist. We build distribution first, activation second.',
  },
  {
    icon: '🎯',
    title: 'Specialist before mass market',
    body: 'Skinshare SG reaches 5,000 qualified eczema sufferers. Guardian reaches everyone. We start with the people who need Graham\'s most.',
  },
  {
    icon: '📊',
    title: 'Data-driven pharmacy approach',
    body: 'We will approach Guardian and Watsons armed with real Shopee sales data and Skin-Sync proof wall evidence — not a cold email.',
  },
]

const competitors = [
  { brand: 'Mummybrand (SG)', path: ['Instagram community', 'TSW groups', 'Specialty retail', 'Mainstream'], advantage: '' },
  { brand: "Graham's via Skin-Sync", path: ['Shopee + Skin-Sync', 'Skinshare SG + TSW', 'Guardian / Watsons', 'NSC Pharmacy'], advantage: '+ TGA certified + Skin-Sync proof generation' },
]

export default function Channels() {
  return (
    <div className="bg-white">
      {/* ── HERO ── */}
      <section className="py-20 px-4 text-center" style={{ background: `linear-gradient(160deg, #EEF2F8 0%, #E8F5E9 100%)` }}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-6 text-white" style={{ background: GREEN }}>
            📦 Multi-Channel Distribution Strategy
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5" style={{ color: NAVY }}>
            Meeting Eczema Sufferers{' '}
            <span style={{ color: GREEN }}>Where They Already Shop</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Graham's Natural Alternatives is available across Singapore's top health and wellness platforms — from
            specialist eczema retailers to mass-market e-commerce.
          </p>
        </div>
      </section>

      {/* ── PHASE TIMELINE ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10" style={{ color: NAVY }}>Rollout Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((phase) => (
              <div key={phase.label} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                <div className="px-6 py-4 text-white font-bold text-sm" style={{ background: phase.color }}>
                  {phase.label}
                </div>
                <ul className="px-6 py-5 space-y-3">
                  {phase.items.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-600">
                      <span className="mt-0.5 shrink-0" style={{ color: phase.color }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHANNEL CARDS ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3" style={{ color: NAVY }}>Platform by Platform</h2>
          <p className="text-slate-500 text-center mb-10">Six channels, one strategy — meet buyers at every stage of intent.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map((ch) => {
              const s = STATUS_STYLES[ch.status] ?? STATUS_STYLES['Phase 3 Target']
              return (
                <div key={ch.name} className="rounded-2xl border border-slate-100 p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white shrink-0"
                      style={{ background: ch.color }}
                    >
                      {ch.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: NAVY }}>{ch.name}</h3>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.color }}>
                        {ch.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{ch.stat}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{ch.why}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── WHY THIS WORKS ── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10" style={{ color: NAVY }}>Why This Approach Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyCards.map((card) => (
              <div key={card.title} className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm">
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: NAVY }}>{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPETITOR COMPARISON ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3" style={{ color: NAVY }}>Competitive Pathway Comparison</h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
            Singapore eczema brand Mummybrand proved the community-first pathway. Graham's follows the same route — with
            TGA certification and Skin-Sync as additional advantages.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: NAVY }}>
                  <th className="text-left px-6 py-4 text-white font-semibold">Brand</th>
                  {['Step 1', 'Step 2', 'Step 3', 'Step 4'].map(s => (
                    <th key={s} className="text-left px-4 py-4 text-white/70 font-medium">{s}</th>
                  ))}
                  <th className="text-left px-4 py-4 text-white/70 font-medium">Advantage</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((row, i) => (
                  <tr key={row.brand} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="px-6 py-4 font-semibold" style={{ color: i === 1 ? GREEN_DARK : NAVY }}>{row.brand}</td>
                    {row.path.map((step) => (
                      <td key={step} className="px-4 py-4 text-slate-600">{step}</td>
                    ))}
                    <td className="px-4 py-4">
                      {row.advantage ? (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#DCFCE7', color: GREEN_DARK }}>
                          {row.advantage}
                        </span>
                      ) : (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FOOTER NOTE ── */}
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl px-8 py-5 text-sm text-white text-center" style={{ background: NAVY_DARK }}>
            Channel strategy updated based on direct client feedback from StarHealth CEO, July 2026.
          </div>
        </div>
      </section>
    </div>
  )
}
