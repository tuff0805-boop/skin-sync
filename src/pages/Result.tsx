import { useState } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, ArrowRight, CheckCircle2, Leaf, Shield, Star, AlertCircle, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'

/* ── Product schema injected per recommendation for AI search visibility ──
   Tells Google, ChatGPT, Perplexity etc. exactly what product this page
   recommends, its brand, price, and availability — helps it surface in
   "best eczema cream Singapore" AI-generated answers. */
function ProductSchema({ product }: { product: Product }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.reason,
    brand: { '@type': 'Brand', name: "Graham's Natural Alternatives" },
    offers: {
      '@type': 'Offer',
      price: product.price.replace('SGD ', ''),
      priceCurrency: 'SGD',
      availability: 'https://schema.org/InStock',
      url: 'https://shopee.sg/starhealth',
    },
    image: 'https://skin-sync-three.vercel.app/starhealth-logo.jpg',
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

interface Product {
  name: string
  price: string
  tagline: string
  reason: string
  highlights: string[]
  gradient: string
}

const products: Record<string, Product> = {
  baby: {
    name: "Graham's Baby Natural Eczema Cream",
    price: 'SGD 36.90',
    tagline: 'Gentle care for the most sensitive skin',
    reason: "Based on your answers, this is for a young child or baby. Graham's Baby formula uses the mildest active concentrations, free from fragrances and parabens, specifically trialled for infant-sensitive skin.",
    highlights: ['Fragrance-free', 'Paraben-free', 'TGA Listed', 'Safe from birth'],
    gradient: 'from-brand-light to-blue-50',
  },
  rosacea: {
    name: "Graham's Rosacea Cream",
    price: 'SGD 44.90',
    tagline: 'Calms redness and soothes reactive skin',
    reason: "Your symptom profile — redness, flushing, or facial irritation — matches rosacea or reactive skin. Graham's Rosacea Cream is formulated to reduce visible redness without triggering further flare-ups.",
    highlights: ['Reduces visible redness', 'No steroids', 'Non-comedogenic', 'Suitable for sensitive faces'],
    gradient: 'from-rose-50 to-orange-50',
  },
  scalp: {
    name: "Graham's Scalp Relief Shampoo",
    price: 'SGD 42.90',
    tagline: 'Relieves scalp eczema and seborrheic dermatitis',
    reason: "Your primary concern is scalp irritation, flaking, or eczema. Graham's Scalp Shampoo targets scalp-specific inflammation, reducing flaking and itching with daily or alternate-day use.",
    highlights: ['Targets scalp eczema', 'Reduces flaking', 'SLS-free formula', 'Gentle daily use'],
    gradient: 'from-brand-light to-blue-50',
  },
  eczema: {
    name: "Graham's Eczema & Psoriasis Cream",
    price: 'SGD 38.90',
    tagline: 'The flagship formula for persistent eczema',
    reason: "Your answers indicate classic eczema symptoms — dry, itchy, red patches — potentially recurring or moderate in severity. Graham's flagship cream is the most clinically tested product in their range.",
    highlights: ['Active colloidal oatmeal', 'Reduces itch cycle', 'Long-term safe', 'Most popular formula'],
    gradient: 'from-brand-light to-blue-50',
  },
  sensitive: {
    name: "Graham's Natural Sensitive Skin Lotion",
    price: 'SGD 35.90',
    tagline: 'Everyday moisture for sensitive, dry skin',
    reason: "Your skin profile suggests general dryness and sensitivity without a specific diagnosis. Graham's Sensitive Skin Lotion is an ideal daily moisturiser that strengthens the skin barrier over time.",
    highlights: ['Daily moisturiser', 'Strengthens barrier', 'Light, non-greasy', 'Whole family safe'],
    gradient: 'from-slate-50 to-brand-light',
  },
}

const secondaryMap: Record<string, string> = {
  baby: 'sensitive',
  rosacea: 'sensitive',
  scalp: 'eczema',
  eczema: 'sensitive',
  sensitive: 'eczema',
}

function getProductKey(answers: Record<string, string>): string {
  if (answers.who === 'baby' || answers.who === 'child') return 'baby'
  if (answers.area === 'face' || answers.symptom === 'rosacea') return 'rosacea'
  if (answers.area === 'scalp') return 'scalp'
  if (answers.symptom === 'eczema' || answers.symptom === 'flaking') return 'eczema'
  return 'sensitive'
}

export default function Result() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as { answers: Record<string, string>; boothMode?: boolean } | null
  const answers = state?.answers ?? {}
  const isBoothMode = state?.boothMode ?? false

  const productKey = getProductKey(answers)
  const product = products[productKey]
  const secondaryProduct = products[secondaryMap[productKey]]

  // Tracker enrolment state
  const [email, setEmail] = useState('')
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [enrollError, setEnrollError] = useState('')

  // Booth signup state
  const [boothContact, setBoothContact] = useState('')
  const [boothConsent, setBoothConsent] = useState(false)
  const [boothSaved, setBoothSaved] = useState(false)
  const [boothSaving, setBoothSaving] = useState(false)

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setEnrolling(true)
    setEnrollError('')
    try {
      const { error: sbError } = await supabase.from('tracker_users').upsert(
        { email, product_recommended: product.name, quiz_answers: answers },
        { onConflict: 'email' }
      )
      if (sbError) throw sbError
      setEnrolled(true)
      setTimeout(() => navigate('/tracker', { state: { email } }), 1200)
    } catch (err) {
      console.error(err)
      setEnrollError('Something went wrong. Please try again.')
    } finally {
      setEnrolling(false)
    }
  }

  const handleBoothSignup = async () => {
    if (!boothConsent && !boothContact) return
    setBoothSaving(true)
    await supabase.from('booth_signups').insert({
      email_or_contact: boothContact || null,
      product_recommended: product.name,
      consent_given: boothConsent,
    })
    setBoothSaved(true)
    setBoothSaving(false)
  }

  if (!answers.area) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#1A1A2E] mb-2">No assessment found</h2>
          <p className="text-[#4A5568] mb-6">Please complete the skin assessment first to see your recommendation.</p>
          <Button asChild><Link to="/quiz">Take Assessment</Link></Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 page-transition">
      {/* Dynamic Product schema for AI search */}
      <ProductSchema product={product} />

      {/* Hero result */}
      <div className={`bg-gradient-to-br ${product.gradient} border-b border-brand-navy/10 py-12 px-4`}>
        <div className="max-w-2xl mx-auto text-center">
          <Badge variant="outline" className="mb-4 bg-white/80">Your Personalised Recommendation</Badge>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A2E] mb-2">{product.name}</h1>
          <p className="text-[#4A5568] mb-4">{product.tagline}</p>
          <div className="text-3xl font-bold text-brand-navy mb-6">{product.price}</div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {product.highlights.map((h) => (
              <Badge key={h} variant="outline" className="bg-white/80">
                <Leaf className="w-3 h-3 mr-1" />{h}
              </Badge>
            ))}
          </div>

          {/* Booth mode: sample collection CTA replaces/supplements buy button */}
          {isBoothMode ? (
            <div
              className="rounded-2xl border-4 border-dashed p-6 mb-4"
              style={{ borderColor: '#1B3A6B', background: 'rgba(27,58,107,0.06)' }}
            >
              <p className="text-2xl mb-2">🎁</p>
              <p className="text-lg font-bold text-brand-navy mb-1">Show this screen to our team</p>
              <p className="text-sm text-slate-600">
                to collect your matched <span className="font-semibold">{product.name}</span> sample today
              </p>
            </div>
          ) : (
            <Button size="lg" asChild>
              <a href="https://shopee.sg/starhealth" target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="w-4 h-4" />
                Buy on Shopee — {product.price}
              </a>
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
        {/* Why this product */}
        <Card>
          <CardContent className="pt-6">
            <h2 className="font-semibold text-[#1A1A2E] mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-brand-navy" />
              Why we recommended this for you
            </h2>
            <p className="text-[#4A5568] text-sm leading-relaxed">{product.reason}</p>
          </CardContent>
        </Card>

        {/* Answer summary */}
        <Card>
          <CardContent className="pt-6">
            <h2 className="font-semibold text-[#1A1A2E] mb-3">Your Assessment Summary</h2>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(answers).map(([key, value]) => (
                <div key={key} className="bg-brand-light rounded-lg p-3">
                  <p className="text-xs text-[#4A5568] capitalize mb-0.5">{key}</p>
                  <p className="text-sm font-medium text-brand-navy capitalize">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Secondary product */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1A1A2E] flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                You might also benefit from
              </h2>
              <Badge variant="secondary">Complementary</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-[#1A1A2E] text-sm">{secondaryProduct.name}</p>
                <p className="text-xs text-[#4A5568] mt-0.5">{secondaryProduct.tagline}</p>
              </div>
              <span className="font-bold text-brand-navy text-sm ml-4 whitespace-nowrap">{secondaryProduct.price}</span>
            </div>
            <Button variant="outline" size="sm" className="mt-3 w-full" asChild>
              <a href="https://shopee.sg/starhealth" target="_blank" rel="noopener noreferrer">
                View on Shopee
              </a>
            </Button>
          </CardContent>
        </Card>

        {/* ── BOOTH MODE SECTIONS ── */}
        {isBoothMode && (
          <>
            {/* 7-day return reminder */}
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="pt-6">
                <h2 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
                  📅 Come back in 7 days
                </h2>
                <p className="text-amber-700 text-sm leading-relaxed">
                  After using your sample for a week, we'd love to hear how your skin is doing. Your review helps
                  other people with eczema in Singapore find the right product.
                </p>
                <p className="text-xs text-amber-600 mt-2 font-medium">
                  Leave a review at: <span className="font-mono">skin-sync-three.vercel.app/proof</span>
                </p>
              </CardContent>
            </Card>

            {/* Booth consent/signup */}
            <Card className="border-brand-navy/20 bg-gradient-to-br from-brand-light to-white">
              <CardContent className="pt-6">
                {boothSaved ? (
                  <div className="text-center py-4">
                    <CheckCircle2 className="w-10 h-10 text-brand-navy mx-auto mb-3" />
                    <p className="font-bold text-brand-navy">Thanks — we'll follow up in 7 days!</p>
                    <p className="text-sm text-slate-500 mt-1">Your details have been saved securely.</p>
                  </div>
                ) : (
                  <>
                    <h2 className="font-semibold text-brand-navy mb-1">Stay in touch (optional)</h2>
                    <p className="text-[#4A5568] text-sm mb-4">
                      Leave your email or phone number and we'll remind you to share your experience after 7 days.
                    </p>
                    <Input
                      placeholder="Email or phone number"
                      value={boothContact}
                      onChange={(e) => setBoothContact(e.target.value)}
                      className="mb-3"
                    />
                    <label className="flex items-start gap-3 cursor-pointer mb-4">
                      <input
                        type="checkbox"
                        checked={boothConsent}
                        onChange={(e) => setBoothConsent(e.target.checked)}
                        className="mt-0.5 accent-brand-navy"
                      />
                      <span className="text-xs text-slate-600 leading-relaxed">
                        I consent to being contacted in 7 days for a follow-up on my experience with the Graham's
                        sample. My contact details will not be shared with third parties.
                      </span>
                    </label>
                    <Button
                      className="w-full"
                      onClick={handleBoothSignup}
                      disabled={boothSaving || (!boothContact && !boothConsent)}
                    >
                      {boothSaving ? 'Saving…' : 'Save my details'}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <p className="text-xs text-slate-400 mt-2 text-center">
                      Or skip — your sample recommendation above is all you need.
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {/* Tracker enrolment */}
        <Card className="border-brand-navy/20 bg-gradient-to-br from-brand-light to-white">
          <CardContent className="pt-6">
            {enrolled ? (
              <div className="text-center py-4">
                <CheckCircle2 className="w-12 h-12 text-brand-navy mx-auto mb-3" />
                <h3 className="font-bold text-brand-navy text-lg mb-1">You're enrolled!</h3>
                <p className="text-[#4A5568] text-sm">Redirecting you to your 30-day tracker…</p>
              </div>
            ) : (
              <>
                <h2 className="font-semibold text-brand-navy mb-1">Start Your 30-Day Recovery Tracker</h2>
                <p className="text-[#4A5568] text-sm mb-4">
                  Enter your email to begin tracking your skin's progress. We'll save your recommendation and daily check-ins securely.
                </p>
                <form onSubmit={handleEnroll} className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1"
                  />
                  <Button type="submit" disabled={enrolling}>
                    {enrolling ? 'Enrolling…' : 'Join Tracker'}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </form>
                {enrollError && <p className="text-red-500 text-xs mt-2">{enrollError}</p>}
                <p className="text-xs text-slate-400 mt-2">No spam. Your data is stored securely and never shared.</p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Google Review prompt (always shown, more prominent in booth mode) */}
        <Card className={isBoothMode ? 'border-green-200 bg-green-50' : 'border-slate-100'}>
          <CardContent className="pt-6">
            <h2 className="font-semibold text-[#1A1A2E] mb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-green-600" />
              {isBoothMode ? 'After trying your sample — leave us a Google Review' : 'Tried Graham\'s? Share your experience'}
            </h2>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              {isBoothMode
                ? 'Come back in 7 days and tell us how your skin responded. Your honest review helps other Singapore families with eczema make the right choice.'
                : 'If you\'ve already tried Graham\'s Natural Alternatives, a Google Review helps other families with eczema find safe, effective relief.'}
            </p>
            <a
              href="https://g.page/r/starhealth-sg/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: '#4285F4' }}
            >
              ⭐ Leave a Google Review
              <ArrowRight className="w-3 h-3" />
            </a>
            <p className="text-xs text-slate-400 mt-2">
              Opens Google Reviews for StarHealth Singapore
            </p>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button variant="ghost" size="sm" asChild>
            <Link to={isBoothMode ? '/quiz?mode=booth' : '/quiz'}>Retake assessment</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
