import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'

const NAVY = '#1B3A6B'
const RED = '#C8102E'
const GREEN = '#16A34A'
const AMBER = '#D97706'

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, color = NAVY }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div className="bg-white rounded-2xl border p-6 flex flex-col gap-1" style={{ borderColor: '#E2E8F0' }}>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <p className="font-bold text-3xl" style={{ color }}>{value}</p>
      {sub && <p className="text-slate-400 text-xs mt-1">{sub}</p>}
    </div>
  )
}

// ── Insight card ─────────────────────────────────────────────────────────────
function InsightCard({ icon, text, accent = false }: { icon: string; text: string; accent?: boolean }) {
  return (
    <div
      className="rounded-xl px-5 py-4 flex items-start gap-3"
      style={{
        background: accent ? '#FEF3C7' : '#F0FDF4',
        border: `1.5px solid ${accent ? '#FCD34D' : '#86EFAC'}`,
      }}
    >
      <span className="text-xl shrink-0 mt-0.5">{icon}</span>
      <p className="text-sm leading-relaxed" style={{ color: accent ? '#92400E' : '#166534' }}>{text}</p>
    </div>
  )
}

// ── Section heading ───────────────────────────────────────────────────────────
function SectionHeading({ children, badge }: { children: React.ReactNode; badge?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="text-xl font-bold" style={{ color: NAVY }}>{children}</h2>
      {badge && (
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold text-white" style={{ background: RED }}>
          {badge}
        </span>
      )}
    </div>
  )
}

// ── Data ─────────────────────────────────────────────────────────────────────
const funnelData = [
  { step: 'Landing visits', count: 284, pct: null },
  { step: 'Quiz started', count: 147, pct: '51.8%' },
  { step: 'Quiz completed', count: 89, pct: '60.5%' },
  { step: 'Tracker sign-up', count: 31, pct: '34.8%' },
  { step: 'Repeat visit (Wk 2+)', count: 18, pct: '58.1%' },
]

const effectivenessData = [
  { product: 'Baby Eczema Cream', week1: 7.2, week4: 3.8, improvement: 47 },
  { product: 'C+ Cream', week1: 6.8, week4: 4.1, improvement: 40 },
  { product: 'Face & Eyelid Cream', week1: 5.9, week4: 3.2, improvement: 46 },
]

const ageData = [
  { name: 'Students (18–25)', value: 38, color: '#1B3A6B' },
  { name: 'Young Parents (26–35)', value: 31, color: '#C8102E' },
  { name: 'Adults (36–50)', value: 21, color: '#0891B2' },
  { name: '50+', value: 10, color: '#94A3B8' },
]

const severityData = [
  { name: 'Mild', value: 29, color: '#86EFAC' },
  { name: 'Moderate', value: 44, color: '#FCD34D' },
  { name: 'Severe', value: 27, color: '#FCA5A5' },
]

const boothData = [
  { location: 'NP Campus Booth', respondents: 31, completions: 22, conversion: 71, status: 'active' },
  { location: 'Skinshare SG Event', respondents: 100, completions: null, conversion: null, status: 'upcoming' },
  { location: 'Hairdresser Kiosk Pilot', respondents: 20, completions: null, conversion: null, status: 'upcoming' },
]

// ── Funnel step bar ───────────────────────────────────────────────────────────
function FunnelBar({ step, count, pct, maxCount }: { step: string; count: number; pct: string | null; maxCount: number }) {
  const width = (count / maxCount) * 100
  return (
    <div className="flex items-center gap-4">
      <div className="text-right shrink-0" style={{ width: 180 }}>
        <p className="text-sm font-medium text-slate-600">{step}</p>
      </div>
      <div className="flex-1 h-9 bg-slate-100 rounded-lg overflow-hidden relative">
        <div
          className="h-full rounded-lg flex items-center px-3 transition-all duration-700"
          style={{ width: `${width}%`, background: NAVY }}
        >
          <span className="text-white font-bold text-sm">{count}</span>
        </div>
      </div>
      {pct && (
        <div className="shrink-0 w-16 text-right">
          <span className="text-sm font-semibold" style={{ color: count < 50 ? RED : GREEN }}>{pct}</span>
        </div>
      )}
      {!pct && <div className="shrink-0 w-16" />}
    </div>
  )
}

// ── Custom tooltip for bar chart ──────────────────────────────────────────────
function EffectivenessTooltip({ active, payload, label }: { active?: boolean; payload?: { dataKey: string; value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border rounded-xl p-3 shadow-lg text-sm" style={{ borderColor: '#E2E8F0' }}>
      <p className="font-bold mb-2 text-slate-700">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.dataKey === 'week1' ? RED : GREEN }}>
          {p.dataKey === 'week1' ? 'Week 1' : 'Week 4'}: {p.value}/10
        </p>
      ))}
    </div>
  )
}

// ── Custom label for pie chart ────────────────────────────────────────────────
function PieLabel({ cx, cy, midAngle, innerRadius, outerRadius, value }: {
  cx: number; cy: number; midAngle: number; innerRadius: number; outerRadius: number; value: number
}) {
  const RADIAN = Math.PI / 180
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={700}>
      {`${value}%`}
    </text>
  )
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Demo mode banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-center">
        <p className="text-amber-800 text-sm font-medium">
          📊 Demo Mode — Live data will populate as users engage with the platform
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">

        {/* Page header */}
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: NAVY }}>AI Intelligence Dashboard</h1>
            <p className="text-slate-500 mt-1">StarHealth internal platform analytics · Skin-Sync by Graham's Natural Alternatives</p>
          </div>
          <span
            className="px-4 py-2 rounded-full text-white text-sm font-semibold"
            style={{ background: NAVY }}
          >
            Internal View
          </span>
        </div>

        {/* ── Section 1: Overview stats ─────────────────────────────────────── */}
        <section>
          <SectionHeading badge="Live Seed Data">Overview</SectionHeading>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total quiz completions" value="47" sub="Since platform launch" color={NAVY} />
            <StatCard label="Active tracker users" value="12" sub="30-day tracker ongoing" color={GREEN} />
            <StatCard label="Avg skin improvement" value="68%" sub="Week 4 vs Week 1 severity score" color={GREEN} />
            <StatCard label="Booth respondents" value="31" sub="NP campus booth activation" color={RED} />
          </div>
        </section>

        {/* ── Section 2: Funnel ─────────────────────────────────────────────── */}
        <section>
          <SectionHeading>Website Flow Optimisation</SectionHeading>
          <div className="bg-white rounded-2xl border p-6 sm:p-8" style={{ borderColor: '#E2E8F0' }}>
            <p className="text-sm text-slate-500 mb-6">Conversion funnel — landing to repeat engagement</p>
            <div className="space-y-4">
              {funnelData.map(row => (
                <FunnelBar
                  key={row.step}
                  step={row.step}
                  count={row.count}
                  pct={row.pct}
                  maxCount={284}
                />
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-4">
              % shown is conversion from the previous step
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <InsightCard
              icon="⚠️"
              text="Drop-off point: Quiz Step 3 — consider simplifying the severity question to improve completion rate."
              accent
            />
            <InsightCard
              icon="💡"
              text="Pricing opportunity: 67% of users who completed the quiz viewed the Baby Eczema Cream — bundle with Bath Oil for higher AOV."
              accent
            />
          </div>
        </section>

        {/* ── Section 3: Product effectiveness ─────────────────────────────── */}
        <section>
          <SectionHeading>Product Effectiveness — Before vs After (4 Weeks)</SectionHeading>
          <div className="bg-white rounded-2xl border p-6 sm:p-8" style={{ borderColor: '#E2E8F0' }}>
            <p className="text-sm text-slate-500 mb-1">Average severity score (1–10 scale, lower = better)</p>
            <div className="flex items-center gap-6 mb-6 text-xs font-medium">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: RED }} />Week 1</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: GREEN }} />Week 4</span>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={effectivenessData} barCategoryGap="30%" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis
                  dataKey="product"
                  tick={{ fontSize: 12, fill: '#64748B' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
                <Tooltip content={<EffectivenessTooltip />} />
                <Bar dataKey="week1" name="Week 1" fill={RED} radius={[6, 6, 0, 0]} />
                <Bar dataKey="week4" name="Week 4" fill={GREEN} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

            {/* Improvement badges */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {effectivenessData.map(d => (
                <div key={d.product} className="rounded-xl p-4 text-center" style={{ background: '#F0FDF4' }}>
                  <p className="text-2xl font-bold" style={{ color: GREEN }}>{d.improvement}%</p>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">{d.product}</p>
                  <p className="text-xs text-slate-400">improvement</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <InsightCard
              icon="📋"
              text="Product effectiveness data supports Guardian/Watsons pitch — average 44% symptom reduction across all tracked users after 4 weeks."
            />
          </div>
        </section>

        {/* ── Section 4: Segmentation ───────────────────────────────────────── */}
        <section>
          <SectionHeading>Customer Segmentation</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Age donut */}
            <div className="bg-white rounded-2xl border p-6" style={{ borderColor: '#E2E8F0' }}>
              <h3 className="font-semibold text-slate-700 mb-4">By Age Group</h3>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={ageData}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    dataKey="value"
                    labelLine={false}
                    label={PieLabel as React.FC}
                  >
                    {ageData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend
                    formatter={(value: string) => <span style={{ fontSize: 12, color: '#475569' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Severity donut */}
            <div className="bg-white rounded-2xl border p-6" style={{ borderColor: '#E2E8F0' }}>
              <h3 className="font-semibold text-slate-700 mb-4">By Skin Condition Severity</h3>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie
                    data={severityData}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    dataKey="value"
                    labelLine={false}
                    label={PieLabel as React.FC}
                  >
                    {severityData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend
                    formatter={(value: string) => <span style={{ fontSize: 12, color: '#475569' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <InsightCard
              icon="👨‍👩‍👧"
              text="Young parents are the highest-intent segment — prioritise Skinshare SG outreach for this group."
            />
            <InsightCard
              icon="📱"
              text="44% moderate severity users are prime candidates for the 30-day tracker — increase onboarding prompts post-quiz."
            />
          </div>
        </section>

        {/* ── Section 5: Operational / booth ROI ───────────────────────────── */}
        <section>
          <SectionHeading>Operational Performance — Booth & Location ROI</SectionHeading>
          <div className="bg-white rounded-2xl border overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b" style={{ borderColor: '#EEF2F8', background: '#FAFBFF' }}>
                  <th className="text-left px-6 py-4 font-semibold text-slate-600">Location</th>
                  <th className="text-right px-4 py-4 font-semibold text-slate-600">Respondents</th>
                  <th className="text-right px-4 py-4 font-semibold text-slate-600">Completions</th>
                  <th className="text-right px-4 py-4 font-semibold text-slate-600">Conversion</th>
                  <th className="text-right px-6 py-4 font-semibold text-slate-600">ROI Signal</th>
                </tr>
              </thead>
              <tbody>
                {boothData.map((row, i) => (
                  <tr
                    key={row.location}
                    className={i < boothData.length - 1 ? 'border-b' : ''}
                    style={{ borderColor: '#EEF2F8' }}
                  >
                    <td className="px-6 py-4 font-medium text-slate-700">{row.location}</td>
                    <td className="px-4 py-4 text-right text-slate-600">
                      {row.status === 'upcoming' ? (
                        <span className="text-slate-400">Projected {row.respondents - 20}–{row.respondents + 20}</span>
                      ) : row.respondents}
                    </td>
                    <td className="px-4 py-4 text-right text-slate-600">
                      {row.completions ?? <span className="text-slate-400">—</span>}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold">
                      {row.conversion != null ? (
                        <span style={{ color: row.conversion >= 70 ? GREEN : AMBER }}>{row.conversion}%</span>
                      ) : <span className="text-slate-400">—</span>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {row.status === 'active' ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: GREEN }}>
                          HIGH ROI
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: AMBER }}>
                          UPCOMING
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <InsightCard
              icon="🎯"
              text="NP campus booth achieved 71% scan-to-completion rate — replicate format for all future activations."
            />
          </div>
        </section>

        {/* Footer note */}
        <div className="pb-6 text-center text-xs text-slate-400">
          Skin-Sync Analytics · StarHealth Singapore · Week 18 Presentation Build ·{' '}
          All figures are seed/demo data representative of projected platform activity
        </div>
      </div>
    </div>
  )
}
