import { NAVY, NAVY_DARK, GREEN, GREEN_DARK } from './types'

interface Props {
  onAssessment: () => void
  onReturn: () => void
}

export default function GlasshouseHome({ onAssessment, onReturn }: Props) {
  return (
    <div className="kiosk-screen flex flex-col" style={{ background: '#F8FAFB' }}>
      {/* Header */}
      <div className="flex flex-col items-center pt-12 pb-6 px-8">
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-14 w-auto object-contain mb-5" />
        <h1 className="text-4xl font-bold tracking-tight text-center" style={{ color: NAVY }}>
          Glasshouse Station
        </h1>
        <p className="text-lg text-slate-500 mt-2 text-center">
          Your sustainable wellness hub by Graham's Natural Alternatives
        </p>
      </div>

      {/* Two-flow split */}
      <div className="flex flex-1 gap-6 px-10 pb-10">
        {/* Flow A — Skin Assessment */}
        <button
          className="flex-1 flex flex-col items-center justify-center rounded-3xl text-white p-10 gap-6 transition-transform active:scale-95 shadow-2xl"
          style={{ background: `linear-gradient(145deg, ${NAVY}, ${NAVY_DARK})` }}
          onPointerDown={onAssessment}
        >
          {/* Icon */}
          <div className="w-28 h-28 rounded-full bg-white/15 flex items-center justify-center text-6xl shadow-inner">
            🔬
          </div>

          <div className="text-center">
            <div
              className="inline-block px-4 py-1 rounded-full text-xs font-bold mb-3 tracking-widest uppercase"
              style={{ background: '#C8102E', color: '#fff' }}
            >
              Free · 60 Seconds
            </div>
            <h2 className="text-3xl font-bold mb-2">Biometric Skin Assessment</h2>
            <p className="text-white/75 text-base leading-relaxed max-w-xs mx-auto">
              Discover your personalised Graham's product recommendation based on your skin type and concerns
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div
              className="px-10 py-4 rounded-2xl font-bold text-xl shadow-lg"
              style={{ background: 'white', color: NAVY }}
            >
              Start Assessment →
            </div>
            <p className="text-white/50 text-xs">Tap anywhere on this panel</p>
          </div>
        </button>

        {/* Flow B — Return & Earn */}
        <button
          className="flex-1 flex flex-col items-center justify-center rounded-3xl text-white p-10 gap-6 transition-transform active:scale-95 shadow-2xl"
          style={{ background: `linear-gradient(145deg, ${GREEN}, ${GREEN_DARK})` }}
          onPointerDown={onReturn}
        >
          {/* Icon */}
          <div className="w-28 h-28 rounded-full bg-white/15 flex items-center justify-center text-6xl shadow-inner">
            ♻️
          </div>

          <div className="text-center">
            <div
              className="inline-block px-4 py-1 rounded-full text-xs font-bold mb-3 tracking-widest uppercase"
              style={{ background: 'white', color: GREEN_DARK }}
            >
              Earn Rewards
            </div>
            <h2 className="text-3xl font-bold mb-2">Smart-Loop Return</h2>
            <p className="text-white/75 text-base leading-relaxed max-w-xs mx-auto">
              Return empty Graham's packaging for recycling and earn discount vouchers toward your next purchase
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div
              className="px-10 py-4 rounded-2xl font-bold text-xl shadow-lg"
              style={{ background: 'white', color: GREEN_DARK }}
            >
              Return Packaging →
            </div>
            <p className="text-white/50 text-xs">Tap anywhere on this panel</p>
          </div>
        </button>
      </div>

      {/* Footer strip */}
      <div
        className="py-3 px-8 flex items-center justify-center gap-6 text-xs text-white/70"
        style={{ background: NAVY }}
      >
        {['✓ TGA Listed', '✓ Steroid-Free', '✓ Safe from 2 Years Old', '♻️ Carbon Neutral Packaging'].map(b => (
          <span key={b}>{b}</span>
        ))}
      </div>
    </div>
  )
}
