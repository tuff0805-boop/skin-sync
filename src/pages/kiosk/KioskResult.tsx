import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { KioskScreen, QuizAnswers, KioskProduct } from './types'

const products: Record<string, KioskProduct> = {
  baby: {
    name: "Graham's Baby Natural Eczema Cream",
    price: 'SGD 36.90',
    tagline: 'Gentle care for the most sensitive skin',
    reason: 'Formulated specifically for infant and toddler skin. The mildest concentrations, fragrance-free, paraben-free, and TGA-listed for safety.',
    highlights: ['Fragrance-free', 'Paraben-free', 'TGA Listed', 'Safe from birth'],
  },
  rosacea: {
    name: "Graham's Rosacea Cream",
    price: 'SGD 44.90',
    tagline: 'Calms redness and soothes reactive skin',
    reason: 'Matched to your facial redness and flushing. Reduces visible redness without triggering further flare-ups. Non-comedogenic, steroid-free.',
    highlights: ['Reduces redness', 'No steroids', 'Non-comedogenic', 'For sensitive faces'],
  },
  scalp: {
    name: "Graham's Scalp Relief Shampoo",
    price: 'SGD 42.90',
    tagline: 'Relieves scalp eczema and flaking',
    reason: 'Targets scalp-specific inflammation. Reduces flaking and itching with daily or alternate-day use. SLS-free formula.',
    highlights: ['Targets scalp eczema', 'Reduces flaking', 'SLS-free', 'Gentle daily use'],
  },
  eczema: {
    name: "Graham's Eczema & Psoriasis Cream",
    price: 'SGD 38.90',
    tagline: 'The flagship formula for persistent eczema',
    reason: 'Clinically matched to your eczema symptoms. Active colloidal oatmeal breaks the itch cycle. Long-term safe, no steroid rebound.',
    highlights: ['Active colloidal oatmeal', 'Breaks itch cycle', 'Long-term safe', 'Most popular'],
  },
  sensitive: {
    name: "Graham's Natural Sensitive Skin Lotion",
    price: 'SGD 35.90',
    tagline: 'Everyday moisture for sensitive, dry skin',
    reason: 'Ideal for general dryness and sensitive skin. Strengthens the skin barrier over time. Light, non-greasy, safe for the whole family.',
    highlights: ['Daily moisturiser', 'Strengthens barrier', 'Light & non-greasy', 'Family safe'],
  },
}

function getProductKey(answers: QuizAnswers): string {
  if (answers.who === 'baby' || answers.who === 'child') return 'baby'
  if (answers.area === 'face' || answers.symptom === 'rosacea') return 'rosacea'
  if (answers.area === 'scalp') return 'scalp'
  if (answers.symptom === 'eczema' || answers.symptom === 'flaking') return 'eczema'
  return 'sensitive'
}

interface Props {
  answers: QuizAnswers
  onAdvance: (screen: KioskScreen) => void
  onLogoTap: () => void
}

const COUNTDOWN_SECONDS = 45

export default function KioskResult({ answers, onAdvance, onLogoTap }: Props) {
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS)

  const productKey = getProductKey(answers)
  const product = products[productKey]

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(t)
          onAdvance('thankyou')
          return 0
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [onAdvance])

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-10 py-5 border-b shrink-0"
        style={{ borderColor: '#EEF2F8' }}
      >
        <button onClick={onLogoTap} className="focus:outline-none select-none">
          <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        </button>
        <div
          className="px-5 py-2 rounded-full font-semibold text-white"
          style={{ background: '#1B3A6B', fontSize: '1rem' }}
        >
          Your Personalised Result
        </div>
        {/* Countdown */}
        <div className="text-right">
          <p className="text-slate-400" style={{ fontSize: '0.85rem' }}>Returning to home in</p>
          <p
            className="font-bold tabular-nums"
            style={{ color: countdown <= 10 ? '#C8102E' : '#1B3A6B', fontSize: '1.6rem' }}
          >
            {countdown}s
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex gap-0 overflow-hidden">
        {/* Left — product info */}
        <div
          className="flex-1 flex flex-col justify-center px-12 py-8 border-r"
          style={{ borderColor: '#EEF2F8' }}
        >
          <div
            className="inline-block self-start px-4 py-1.5 rounded-full font-bold text-white mb-6"
            style={{ background: '#C8102E', fontSize: '0.9rem', letterSpacing: '0.05em' }}
          >
            RECOMMENDED FOR YOU
          </div>

          <h2
            className="font-bold text-[#1B3A6B] mb-2 leading-tight"
            style={{ fontSize: '2rem' }}
          >
            {product.name}
          </h2>
          <p className="text-slate-500 mb-4" style={{ fontSize: '1.2rem' }}>
            {product.tagline}
          </p>
          <p
            className="font-bold mb-5"
            style={{ color: '#1B3A6B', fontSize: '2rem' }}
          >
            {product.price}
          </p>

          <p className="text-slate-600 mb-6 leading-relaxed" style={{ fontSize: '1.1rem' }}>
            {product.reason}
          </p>

          <div className="flex flex-wrap gap-2">
            {product.highlights.map((h) => (
              <span
                key={h}
                className="px-4 py-1.5 rounded-full font-medium"
                style={{
                  background: '#EEF2F8',
                  color: '#1B3A6B',
                  fontSize: '1rem',
                }}
              >
                ✓ {h}
              </span>
            ))}
          </div>
        </div>

        {/* Right — QR codes */}
        <div className="flex flex-col justify-center gap-6 px-10 py-8" style={{ minWidth: 320 }}>
          {/* QR 1 — Shopee */}
          <div
            className="flex flex-col items-center rounded-2xl p-6 border-2 text-center"
            style={{ borderColor: '#EEF2F8', background: '#FAFBFF' }}
          >
            <QRCodeSVG
              value="https://shopee.sg/starhealth"
              size={150}
              fgColor="#1B3A6B"
              bgColor="transparent"
              level="M"
            />
            <p
              className="font-bold mt-4 text-[#1B3A6B]"
              style={{ fontSize: '1.1rem' }}
            >
              Scan to Buy on Shopee
            </p>
            <p className="text-slate-400 mt-1" style={{ fontSize: '0.85rem' }}>
              shopee.sg/starhealth
            </p>
          </div>

          {/* QR 2 — Tracker */}
          <div
            className="flex flex-col items-center rounded-2xl p-6 border-2 text-center"
            style={{ borderColor: '#1B3A6B', background: '#EEF2F8' }}
          >
            <QRCodeSVG
              value="https://skin-sync-three.vercel.app/tracker"
              size={150}
              fgColor="#1B3A6B"
              bgColor="transparent"
              level="M"
            />
            <p
              className="font-bold mt-4 text-[#1B3A6B]"
              style={{ fontSize: '1.1rem' }}
            >
              Scan to Track Recovery
            </p>
            <p className="text-slate-400 mt-1" style={{ fontSize: '0.85rem' }}>
              Free 30-day tracker
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="px-10 py-4 border-t flex items-center justify-between shrink-0"
        style={{ borderColor: '#EEF2F8', background: '#FAFBFF' }}
      >
        <p className="text-slate-400 font-medium" style={{ fontSize: '1rem' }}>
          Available at <span className="text-[#1B3A6B]">Guardian · Watsons · Unity</span>
        </p>
        {/* Progress bar for countdown */}
        <div className="flex items-center gap-3">
          <div className="w-40 h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${(countdown / COUNTDOWN_SECONDS) * 100}%`,
                background: countdown <= 10 ? '#C8102E' : '#1B3A6B',
              }}
            />
          </div>
          <span className="text-slate-400" style={{ fontSize: '0.9rem' }}>
            Returning to home in {countdown}s
          </span>
        </div>
      </div>
    </div>
  )
}
