import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Upload, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'

const NAVY = '#1B3A6B'
const GREEN = '#16A34A'
const GREEN_DARK = '#15803D'

const PRODUCTS = [
  "Eczema & Psoriasis Cream",
  "Baby Eczema Cream",
  "Rosacea Cream",
  "Scalp Relief Shampoo",
  "Sensitive Skin Lotion",
]

interface GuidanceResult {
  condition: string
  usageAmount: string
  frequency: string
  timing: string
  progress: string
  refillDays: number
  nextTip: string
  error?: string
}

function buildPrompt(product: string, week: number) {
  return `You are a skincare recovery guidance AI for Graham's Natural Alternatives, a TGA-listed Australian natural eczema skincare range. The user is on Week ${week} of their recovery using ${product}.

Analyse the skin condition visible in this photo and provide:

1. CONDITION ASSESSMENT (1-2 sentences): Brief assessment of what you can observe about skin condition, redness, dryness, or recovery progress. Be empathetic and encouraging. Do not make medical diagnoses.

2. USAGE RECOMMENDATION: How much product to apply per session (e.g. "a pea-sized amount" or "thin layer covering affected area") and how many times per day.

3. APPLICATION TIMING: Best times to apply (e.g. after shower, before bed).

4. RECOVERY PROGRESS: Based on week ${week}, are they on track, ahead, or may need more time? One sentence.

5. ESTIMATED REFILL: Based on the recommended usage, estimate how many days the current 75g tube will last at this application rate.

6. NEXT WEEK TIP: One specific actionable tip for next week.

Format your response as JSON only, no markdown, no preamble:
{
  "condition": "...",
  "usageAmount": "...",
  "frequency": "...",
  "timing": "...",
  "progress": "...",
  "refillDays": number,
  "nextTip": "..."
}

Important: If the image does not appear to show skin, respond with {"error": "Please upload a clear photo of the affected skin area."}`
}

async function analyseImage(
  base64: string,
  mediaType: string,
  product: string,
  week: number
): Promise<GuidanceResult> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('VITE_ANTHROPIC_API_KEY not set')

  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image',
            source: { type: 'base64', media_type: mediaType, data: base64 },
          },
          { type: 'text', text: buildPrompt(product, week) },
        ],
      }],
    }),
  })

  if (!resp.ok) {
    const err = await resp.text()
    throw new Error(`API error ${resp.status}: ${err}`)
  }

  const data = await resp.json()
  const text = data.content?.[0]?.text ?? ''
  return JSON.parse(text) as GuidanceResult
}

function fileToBase64(file: File): Promise<{ base64: string; mediaType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      const [header, base64] = result.split(',')
      const mediaType = header.match(/data:([^;]+)/)?.[1] ?? 'image/jpeg'
      resolve({ base64, mediaType })
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// ── Sub-components ─────────────────────────────────────────────────────────

function ResultCard({
  icon, title, accent, children,
}: { icon: string; title: string; accent: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border p-6" style={{ borderColor: accent + '33', background: accent + '0A' }}>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="font-bold text-base" style={{ color: NAVY }}>{title}</h3>
      </div>
      {children}
    </div>
  )
}

function LoadingCard() {
  const [progress, setProgress] = useState(0)
  useState(() => {
    const start = Date.now()
    const tick = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / 3000) * 100, 95)
      setProgress(pct)
      if (pct >= 95) clearInterval(tick)
    }, 50)
    return () => clearInterval(tick)
  })

  return (
    <div className="rounded-2xl border-2 p-8 text-center" style={{ borderColor: '#DBEAFE', background: '#EFF6FF' }}>
      <Loader2 className="w-10 h-10 mx-auto mb-4 animate-spin" style={{ color: NAVY }} />
      <h3 className="font-bold text-xl mb-2" style={{ color: NAVY }}>🔬 Analysing your skin condition…</h3>
      <p className="text-slate-500 text-sm mb-5">Comparing with recovery patterns from our user community</p>
      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{ width: `${progress}%`, background: NAVY }}
        />
      </div>
    </div>
  )
}

// ── Main component ──────────────────────────────────────────────────────────

export default function Guidance() {
  const [product, setProduct] = useState(PRODUCTS[0])
  const [week, setWeek] = useState(1)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GuidanceResult | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [saved, setSaved] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    setImageFile(file)
    setResult(null)
    setApiError(null)
    setSaved(false)
    const url = URL.createObjectURL(file)
    setImagePreview(url)
  }

  const handleAnalyse = async () => {
    if (!imageFile) return
    setLoading(true)
    setResult(null)
    setApiError(null)
    setSaved(false)
    try {
      const { base64, mediaType } = await fileToBase64(imageFile)
      const res = await analyseImage(base64, mediaType, product, week)
      if (res.error) {
        setApiError(res.error)
      } else {
        setResult(res)
      }
    } catch (e) {
      setApiError('Something went wrong communicating with the AI. Please try again.')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!result) return
    await supabase.from('guidance_records').insert({
      user_email: email || null,
      product,
      week_number: week,
      condition_assessment: result.condition,
      usage_recommendation: `${result.usageAmount} — ${result.frequency}`,
      refill_days: result.refillDays,
    })
    setSaved(true)
  }

  return (
    <div className="bg-white min-h-screen">
      {/* ── HERO ── */}
      <section className="py-16 px-4 text-center" style={{ background: 'linear-gradient(160deg, #EEF2F8 0%, #F0FDF4 100%)' }}>
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-5 text-white" style={{ background: NAVY }}>
            🤖 AI Recovery Guidance System
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ color: NAVY }}>
            Smart Usage.{' '}
            <span style={{ color: GREEN }}>Less Waste.</span>{' '}
            Faster Recovery.
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Upload your weekly skin photo and our AI analyses your condition to recommend the exact amount of Graham's
            product you need — no more, no less.
          </p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">

        {/* ── STEP 1 — INPUTS ── */}
        <div className="rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6">
          <h2 className="font-bold text-xl" style={{ color: NAVY }}>Step 1 — Tell Us About Your Recovery</h2>

          {/* Product */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Which Graham's product are you using?</label>
            <select
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2"
              style={{ '--tw-ring-color': NAVY } as React.CSSProperties}
              value={product}
              onChange={e => setProduct(e.target.value)}
            >
              {PRODUCTS.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>

          {/* Week */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Which week of your recovery are you on?</label>
            <div className="flex gap-3">
              {[1, 2, 3, 4].map(w => (
                <button
                  key={w}
                  onClick={() => setWeek(w)}
                  className="flex-1 py-3 rounded-xl font-bold text-sm border-2 transition-all"
                  style={{
                    borderColor: week === w ? NAVY : '#E2E8F0',
                    background: week === w ? NAVY : 'white',
                    color: week === w ? 'white' : '#64748B',
                  }}
                >
                  Week {w}
                </button>
              ))}
            </div>
          </div>

          {/* Photo upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Upload a photo of the affected skin area</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]) }}
            />
            <div
              className="border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors hover:border-blue-400"
              style={{ borderColor: imageFile ? GREEN : '#CBD5E1' }}
              onClick={() => fileRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
            >
              {imagePreview ? (
                <div className="space-y-3">
                  <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-xl object-cover" />
                  <p className="text-sm font-medium" style={{ color: GREEN }}>✓ {imageFile?.name}</p>
                  <p className="text-xs text-slate-400">Click to change photo</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="w-10 h-10 mx-auto text-slate-400" />
                  <p className="font-semibold text-slate-600">Drag & drop or tap to upload</p>
                  <p className="text-xs text-slate-400">JPG, PNG, HEIC up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          <Button
            className="w-full py-4 text-base"
            disabled={!imageFile || loading}
            onClick={handleAnalyse}
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analysing…</>
            ) : (
              <>Analyse My Skin <ArrowRight className="w-4 h-4 ml-2" /></>
            )}
          </Button>
        </div>

        {/* ── LOADING ── */}
        {loading && <LoadingCard />}

        {/* ── ERROR ── */}
        {apiError && !loading && (
          <div className="rounded-2xl border-2 border-red-100 bg-red-50 p-6 text-center">
            <p className="text-2xl mb-3">⚠️</p>
            <h3 className="font-bold text-red-700 mb-1">Couldn't Analyse This Photo</h3>
            <p className="text-sm text-red-600">{apiError}</p>
          </div>
        )}

        {/* ── RESULTS ── */}
        {result && !loading && (
          <div className="space-y-5">
            <h2 className="font-bold text-xl" style={{ color: NAVY }}>Your Personalised Guidance — Week {week}</h2>

            {/* Condition */}
            <ResultCard icon="🔍" title="Condition Assessment" accent={GREEN}>
              <p className="text-slate-700 leading-relaxed">{result.condition}</p>
            </ResultCard>

            {/* Usage */}
            <ResultCard icon="💊" title="Recommended Usage" accent={NAVY}>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div className="bg-white rounded-xl p-4 text-center border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Amount per application</p>
                  <p className="font-bold text-base" style={{ color: NAVY }}>{result.usageAmount}</p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center border border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Times per day</p>
                  <p className="font-bold text-base" style={{ color: NAVY }}>{result.frequency}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Best time to apply:</span> {result.timing}
              </p>
            </ResultCard>

            {/* Progress */}
            <ResultCard icon="📈" title={`Recovery Progress — Week ${week}`} accent="#2563EB">
              <p className="text-slate-700 leading-relaxed">{result.progress}</p>
            </ResultCard>

            {/* Refill */}
            <ResultCard icon="📦" title="Product Will Last" accent="#D97706">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-black tabular-nums" style={{ color: '#D97706' }}>{result.refillDays}</span>
                <span className="text-xl font-bold text-slate-500">days</span>
              </div>
              <p className="text-sm text-slate-400 mb-3">At recommended usage rate</p>
              {result.refillDays < 14 && (
                <a
                  href="https://shopee.sg/starhealth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
                  style={{ background: '#EE4D2D' }}
                >
                  🛒 Reorder Soon on Shopee <ArrowRight className="w-3 h-3" />
                </a>
              )}
            </ResultCard>

            {/* Next tip */}
            <ResultCard icon="✅" title="Your Tip for Next Week" accent={GREEN}>
              <p className="text-slate-700 leading-relaxed">{result.nextTip}</p>
            </ResultCard>

            {/* Sustainability callout */}
            <div className="rounded-2xl p-6" style={{ background: '#F0FDF4', border: `1px solid #86EFAC` }}>
              <p className="font-bold text-base mb-2" style={{ color: GREEN_DARK }}>🌿 Smart Usage = Sustainability</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                By using exactly the right amount, you extend each tube's lifespan and reduce waste. This is
                sustainability in practice — not through buying less, but through using smarter.
              </p>
              <Link to="/carbon" className="text-sm font-medium underline underline-offset-2" style={{ color: GREEN_DARK }}>
                View our carbon transparency report →
              </Link>
            </div>

            {/* Save to Supabase */}
            <div className="rounded-2xl border border-slate-100 p-6 space-y-3">
              <h3 className="font-bold text-sm" style={{ color: NAVY }}>Save Your Guidance History (optional)</h3>
              <p className="text-xs text-slate-400">Enter your email to save this result and track progress week-over-week.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2"
                />
                <Button size="sm" onClick={handleSave} disabled={saved}>
                  {saved ? '✓ Saved' : 'Save'}
                </Button>
              </div>
              {saved && <p className="text-xs text-green-600 font-medium">✓ Guidance record saved to your history.</p>}
            </div>
          </div>
        )}

        {/* ── DISCLAIMER ── */}
        <p className="text-xs text-slate-400 leading-relaxed text-center pt-4 border-t border-slate-100">
          This AI guidance is for informational purposes only and does not constitute medical advice. Always consult a
          qualified dermatologist for persistent or severe skin conditions. Graham's Natural Alternatives is TGA-listed
          and steroid-free.
        </p>
      </div>
    </div>
  )
}
