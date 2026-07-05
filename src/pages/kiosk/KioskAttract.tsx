import { useEffect, useState } from 'react'
import { KioskScreen } from './types'

interface Props {
  onAdvance: (screen: KioskScreen) => void
  logoTapCount: number
  onLogoTap: () => void
}

export default function KioskAttract({ onAdvance, logoTapCount: _logoTapCount, onLogoTap }: Props) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 1200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="kiosk-screen relative overflow-hidden bg-white flex flex-col items-center justify-between py-12 px-8">
      {/* Animated gradient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-10 animate-blob"
          style={{ background: '#1B3A6B' }}
        />
        <div
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full opacity-8 animate-blob-delay"
          style={{ background: '#1B3A6B', animationDelay: '2s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(ellipse, #1B3A6B 0%, transparent 70%)' }}
        />
      </div>

      {/* Logo — triple tap to exit */}
      <button
        onClick={onLogoTap}
        className="relative z-10 focus:outline-none select-none"
        aria-label="Logo"
      >
        <img
          src="/starhealth-logo.jpg"
          alt="StarHealth Mom Essentials"
          className="h-14 w-auto object-contain"
        />
      </button>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <div
          className="inline-block px-5 py-2 rounded-full text-sm font-semibold mb-8 text-white"
          style={{ background: '#C8102E' }}
        >
          FREE · 60 SECONDS · NO REGISTRATION
        </div>

        <h1
          className="font-bold leading-tight mb-6 text-[#1B3A6B]"
          style={{ fontSize: '3.8rem' }}
        >
          Discover Your
          <br />
          <span style={{ color: '#C8102E' }}>Skin Solution</span>
          <br />
          Free in 60 Seconds
        </h1>

        <p className="text-2xl text-slate-500 mb-14 font-light">
          Powered by Graham's Natural Alternatives · StarHealth Singapore
        </p>

        {/* Pulsing CTA button */}
        <button
          onClick={() => onAdvance('scan')}
          className="relative rounded-2xl font-bold text-white focus:outline-none select-none transition-transform active:scale-95"
          style={{
            background: '#1B3A6B',
            fontSize: '2rem',
            padding: '1.4rem 4rem',
            boxShadow: pulse
              ? '0 0 0 24px rgba(27,58,107,0.12), 0 0 0 48px rgba(27,58,107,0.06), 0 8px 40px rgba(27,58,107,0.35)'
              : '0 0 0 8px rgba(27,58,107,0.08), 0 8px 30px rgba(27,58,107,0.25)',
            transition: 'box-shadow 1.2s ease-in-out',
          }}
        >
          Tap to Begin →
        </button>
      </div>

      {/* Bottom trust line */}
      <div className="relative z-10 flex items-center gap-6 text-slate-400" style={{ fontSize: '1.1rem' }}>
        <span>✓ TGA Listed</span>
        <span className="w-1 h-1 rounded-full bg-slate-300" />
        <span>✓ Steroid-Free</span>
        <span className="w-1 h-1 rounded-full bg-slate-300" />
        <span>✓ Safe from 2 Years Old</span>
      </div>
    </div>
  )
}
