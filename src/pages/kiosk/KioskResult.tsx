import { useEffect, useState } from 'react'
import type { QuizAnswers } from './types'
import { NAVY, GREEN, GREEN_DARK } from './types'

interface ProductData {
  key: string
  name: string
  size: string
  price: string
  tag: string
  image: string
  url: string
  reason: string
}

const PRODUCTS: Record<string, ProductData> = {
  babyCream: {
    key: 'babyCream',
    name: "Grahams Natural Baby Eczema Cream",
    size: '75g',
    price: 'SGD 30.15',
    tag: 'Best for babies & young children',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-Baby-Eczema-Cream-75g.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-baby-eczema-cream-75g',
    reason: 'Gentle, steroid-free formula clinically designed for sensitive baby skin. Soothes eczema flare-ups without harsh chemicals.',
  },
  babyOil: {
    key: 'babyOil',
    name: "Grahams Natural Baby Oil",
    size: '100ml',
    price: 'SGD 22.15',
    tag: 'Best for babies & young children',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-Baby-Oil-100ml.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-baby-oil-100ml',
    reason: 'Lightweight natural oil that locks in moisture and calms dry, irritated skin between cream applications.',
  },
  cCream: {
    key: 'cCream',
    name: "Grahams Natural C+ Eczema Body Cream",
    size: '250g',
    price: 'SGD 36.15',
    tag: 'Best for adults & body eczema',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-C-Eczema-Body-Cream-250g.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-c-eczema-body-cream-250g',
    reason: 'The flagship adult formula. Deeply moisturises cracked, inflamed skin and provides long-lasting relief for body eczema.',
  },
  faceCream: {
    key: 'faceCream',
    name: "Grahams Natural C+ Eczema Face Cream",
    size: '75g',
    price: 'SGD 33.15',
    tag: 'Best for face & sensitive areas',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-C-Eczema-Face-Cream-75g.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-c-eczema-face-cream-75g',
    reason: 'Specially formulated for delicate facial skin. Reduces redness, dryness, and itching around eyes and cheeks.',
  },
  rosaceaCream: {
    key: 'rosaceaCream',
    name: "Grahams Natural Rosacea Cream",
    size: '75g',
    price: 'SGD 33.15',
    tag: 'Best for rosacea & facial redness',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-Rosacea-Cream-75g.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-rosacea-cream-75g',
    reason: 'Targets the root cause of facial redness and flushing. Calms inflammation and reduces the visible appearance of rosacea over time.',
  },
  scalpShampoo: {
    key: 'scalpShampoo',
    name: "Grahams Natural Scalp & Body Shampoo",
    size: '200ml',
    price: 'SGD 24.15',
    tag: 'Best for scalp eczema & dandruff',
    image: 'https://www.starhealth.com.sg/cdn/shop/files/Grahams-Natural-Scalp-Body-Shampoo-200ml.jpg',
    url: 'https://www.starhealth.com.sg/products/grahams-natural-scalp-body-shampoo-200ml',
    reason: 'Sulphate-free shampoo that clears flaky, itchy scalp while remaining gentle enough for daily use. Soothes seborrheic dermatitis.',
  },
}

interface Recommendation {
  primary: ProductData
  secondary?: ProductData
}

function getRecommendation(answers: QuizAnswers): Recommendation {
  const who = answers.who
  const area = answers.area
  const symptom = answers.symptom

  if (who === 'baby') {
    return { primary: PRODUCTS.babyCream, secondary: PRODUCTS.babyOil }
  }

  if (who === 'child') {
    if (area === 'face') return { primary: PRODUCTS.faceCream, secondary: PRODUCTS.babyCream }
    return { primary: PRODUCTS.babyCream, secondary: PRODUCTS.babyOil }
  }

  if (area === 'scalp' || symptom === 'scalp_itch') {
    return { primary: PRODUCTS.scalpShampoo, secondary: PRODUCTS.cCream }
  }

  if (area === 'face' && symptom === 'rosacea') {
    return { primary: PRODUCTS.rosaceaCream }
  }

  if (area === 'multiple' && symptom === 'rosacea') {
    return { primary: PRODUCTS.rosaceaCream, secondary: PRODUCTS.cCream }
  }

  if (area === 'face') {
    return { primary: PRODUCTS.faceCream, secondary: PRODUCTS.cCream }
  }

  // body / multiple / elderly / cracked
  return { primary: PRODUCTS.cCream, secondary: PRODUCTS.faceCream }
}

interface Props {
  answers: QuizAnswers
  onDone: () => void
  onReset?: () => void
}

const COUNTDOWN_SECONDS = 45

export default function KioskResult({ answers, onDone, onReset }: Props) {
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS)
  const [imgError, setImgError] = useState<Record<string, boolean>>({})

  const { primary, secondary } = getRecommendation(answers)

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          clearInterval(interval)
          onDone()
          return 0
        }
        return c - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Header */}
      <div
        className="flex items-center justify-between px-10 py-5 border-b shrink-0"
        style={{ borderColor: '#EEF2F8' }}
      >
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />

        <div
          className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-white"
          style={{ background: NAVY, fontSize: '1.05rem' }}
        >
          ⭐ Your Skin Assessment Results
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-400">Auto return in</p>
          <p className="font-bold text-2xl" style={{ color: NAVY }}>{countdown}s</p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex gap-6 px-10 py-6 overflow-hidden">

        {/* LEFT — Primary product */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Match label */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0"
              style={{ background: GREEN }}
            >
              ✓
            </div>
            <p className="font-bold text-slate-500 uppercase tracking-widest" style={{ fontSize: '0.8rem' }}>
              Your perfect match
            </p>
          </div>

          {/* Primary card */}
          <div
            className="flex-1 rounded-3xl border-2 flex flex-col overflow-hidden"
            style={{ borderColor: NAVY, background: '#F8FAFF' }}
          >
            {/* Product image */}
            <div
              className="flex items-center justify-center shrink-0"
              style={{ height: 200, background: '#F0F4FF', borderBottom: '1.5px solid #E2E8F0' }}
            >
              {!imgError[primary.key] ? (
                <img
                  src={primary.image}
                  alt={primary.name}
                  onError={() => setImgError(e => ({ ...e, [primary.key]: true }))}
                  style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', padding: '12px' }}
                />
              ) : (
                <div style={{ fontSize: '4rem' }}>🧴</div>
              )}
            </div>

            {/* Product info */}
            <div className="flex-1 flex flex-col p-5 gap-2.5">
              <span
                className="self-start px-3 py-1 rounded-full text-white font-semibold"
                style={{ background: NAVY, fontSize: '0.75rem' }}
              >
                {primary.tag}
              </span>

              <h2 className="font-bold leading-tight" style={{ color: '#1A1A2E', fontSize: '1.4rem' }}>
                {primary.name}
              </h2>

              <div className="flex items-center gap-3">
                <span className="text-slate-400" style={{ fontSize: '0.9rem' }}>{primary.size}</span>
                <span className="text-slate-300">·</span>
                <span className="font-bold" style={{ color: NAVY, fontSize: '1.15rem' }}>{primary.price}</span>
              </div>

              <p className="text-slate-600 leading-snug flex-1" style={{ fontSize: '0.95rem' }}>
                {primary.reason}
              </p>

              <button
                onPointerDown={() => { window.location.href = primary.url }}
                className="w-full py-4 rounded-2xl text-white font-bold text-xl active:scale-95 transition-transform shadow-lg mt-1"
                style={{ background: `linear-gradient(135deg, ${GREEN}, ${GREEN_DARK})` }}
              >
                Buy Now on StarHealth →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT column */}
        <div className="flex flex-col gap-4" style={{ width: 310 }}>
          {/* Secondary recommendation */}
          {secondary && (
            <>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0"
                  style={{ background: '#64748B' }}
                >
                  +
                </div>
                <p className="font-bold text-slate-400 uppercase tracking-widest" style={{ fontSize: '0.75rem' }}>
                  Pairs well with
                </p>
              </div>

              <div
                className="rounded-2xl border flex gap-4 p-4"
                style={{ borderColor: '#E2E8F0', background: '#FAFBFF' }}
              >
                <div
                  className="rounded-xl flex items-center justify-center shrink-0"
                  style={{ width: 76, height: 76, background: '#F0F4FF' }}
                >
                  {!imgError[secondary.key] ? (
                    <img
                      src={secondary.image}
                      alt={secondary.name}
                      onError={() => setImgError(e => ({ ...e, [secondary.key]: true }))}
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', padding: '4px' }}
                    />
                  ) : (
                    <div style={{ fontSize: '2rem' }}>🧴</div>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <span
                    className="self-start px-2 py-0.5 rounded-full text-white font-semibold"
                    style={{ background: '#64748B', fontSize: '0.65rem' }}
                  >
                    {secondary.tag}
                  </span>
                  <p className="font-semibold leading-tight text-[#1A1A2E]" style={{ fontSize: '0.9rem' }}>
                    {secondary.name}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-slate-500 font-medium" style={{ fontSize: '0.85rem' }}>{secondary.price}</span>
                    <button
                      onPointerDown={() => { window.location.href = secondary.url }}
                      className="px-3 py-1.5 rounded-xl text-white font-semibold text-sm active:scale-95 transition-transform"
                      style={{ background: NAVY }}
                    >
                      View →
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Steroid-free badge */}
          <div
            className="rounded-2xl p-4 text-center"
            style={{ background: '#F0FDF4', border: `1.5px solid ${GREEN}` }}
          >
            <div className="text-2xl mb-1">🌿</div>
            <p className="font-bold text-sm" style={{ color: GREEN_DARK }}>100% Steroid-Free</p>
            <p className="text-xs text-slate-500 mt-0.5 leading-snug">
              Graham's Natural uses certified natural ingredients. No steroids, no harsh chemicals.
            </p>
          </div>

          {/* Countdown bar */}
          <div
            className="rounded-xl px-4 py-3"
            style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0' }}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-slate-400">Screen returns home in</p>
              <p className="font-bold text-sm" style={{ color: NAVY }}>{countdown}s</p>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${(countdown / COUNTDOWN_SECONDS) * 100}%`, background: NAVY }}
              />
            </div>
          </div>

          {/* Start Over */}
          <button
            onPointerDown={onReset ?? onDone}
            className="w-full py-4 rounded-2xl font-bold text-lg border-2 active:scale-95 transition-all"
            style={{
              borderColor: '#E2E8F0',
              color: '#64748B',
              background: 'white',
              marginTop: 'auto',
            }}
          >
            ↺ Start Over
          </button>
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-10 py-3 text-center text-xs text-slate-400 border-t shrink-0"
        style={{ borderColor: '#EEF2F8' }}
      >
        Glasshouse Station by StarHealth Singapore · Results are a recommendation only, not medical advice
      </div>
    </div>
  )
}
