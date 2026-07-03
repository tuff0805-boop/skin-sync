import { useState } from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, ArrowRight, CheckCircle2, Leaf, Shield, Star, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'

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
  const answers = (location.state as { answers: Record<string, string> })?.answers ?? {}

  const productKey = getProductKey(answers)
  const product = products[productKey]
  const secondaryProduct = products[secondaryMap[productKey]]

  const [email, setEmail] = useState('')
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [error, setError] = useState('')

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setEnrolling(true)
    setError('')
    try {
      const { error: sbError } = await supabase.from('tracker_users').upsert(
        {
          email,
          product_recommended: product.name,
          quiz_answers: answers,
        },
        { onConflict: 'email' }
      )
      if (sbError) throw sbError
      setEnrolled(true)
      setTimeout(() => navigate('/tracker', { state: { email } }), 1200)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setEnrolling(false)
    }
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

          <Button size="lg" asChild>
            <a href="https://shopee.sg/starhealth" target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="w-4 h-4" />
              Buy on Shopee — {product.price}
            </a>
          </Button>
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
                {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
                <p className="text-xs text-slate-400 mt-2">No spam. Your data is stored securely and never shared.</p>
              </>
            )}
          </CardContent>
        </Card>

        <div className="text-center">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/quiz">Retake assessment</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
