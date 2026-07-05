import { useEffect, useState } from 'react'
import { KioskScreen } from './types'

interface Props {
  onAdvance: (screen: KioskScreen) => void
  onLogoTap: () => void
}

export default function KioskScan({ onAdvance, onLogoTap }: Props) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'scanning' | 'analysing'>('scanning')

  useEffect(() => {
    // Fill progress over 3 seconds
    const start = Date.now()
    const duration = 3000

    const tick = setInterval(() => {
      const elapsed = Date.now() - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(pct)
      if (pct >= 40) setPhase('analysing')
      if (pct >= 100) {
        clearInterval(tick)
        setTimeout(() => onAdvance('quiz'), 400)
      }
    }, 30)

    return () => clearInterval(tick)
  }, [onAdvance])

  const ringSize = 280

  return (
    <div className="kiosk-screen flex flex-col items-center justify-between py-12 px-8 bg-white">
      {/* Logo */}
      <button onClick={onLogoTap} className="focus:outline-none select-none">
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-14 w-auto object-contain" />
      </button>

      {/* Main content */}
      <div className="flex flex-col items-center text-center">
        <h1 className="font-bold text-[#1B3A6B] mb-4" style={{ fontSize: '3rem' }}>
          Place Your Hand on the Scanner
        </h1>
        <p className="text-slate-500 mb-14" style={{ fontSize: '1.4rem' }}>
          Non-invasive · No chemicals · Results in seconds
        </p>

        {/* Animated scanner ring */}
        <div
          className="relative flex items-center justify-center mb-14"
          style={{ width: ringSize, height: ringSize }}
        >
          {/* Outer glow rings */}
          <div
            className="absolute rounded-full animate-ping-slow"
            style={{
              width: ringSize + 40,
              height: ringSize + 40,
              border: '2px solid rgba(27,58,107,0.15)',
            }}
          />
          <div
            className="absolute rounded-full animate-ping-slower"
            style={{
              width: ringSize + 80,
              height: ringSize + 80,
              border: '2px solid rgba(27,58,107,0.08)',
            }}
          />

          {/* SVG scanner ring */}
          <svg
            width={ringSize}
            height={ringSize}
            className="absolute"
            style={{ transform: 'rotate(-90deg)' }}
          >
            {/* Background track */}
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={(ringSize / 2) - 10}
              fill="none"
              stroke="#EEF2F8"
              strokeWidth="12"
            />
            {/* Progress arc */}
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={(ringSize / 2) - 10}
              fill="none"
              stroke="#1B3A6B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * ((ringSize / 2) - 10)}`}
              strokeDashoffset={`${2 * Math.PI * ((ringSize / 2) - 10) * (1 - progress / 100)}`}
              style={{ transition: 'stroke-dashoffset 0.03s linear' }}
            />
          </svg>

          {/* Inner content */}
          <div className="relative flex flex-col items-center justify-center">
            <div style={{ fontSize: '4rem' }}>🖐️</div>
            <p
              className="font-semibold mt-2"
              style={{ color: '#1B3A6B', fontSize: '1rem' }}
            >
              {phase === 'scanning' ? 'Hold still…' : 'Analysing…'}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-80">
          <div className="flex justify-between mb-2">
            <span className="text-slate-500 font-medium" style={{ fontSize: '1.1rem' }}>
              {phase === 'scanning' ? 'Scanning your skin...' : 'Analysing your skin...'}
            </span>
            <span className="font-bold" style={{ color: '#1B3A6B', fontSize: '1.1rem' }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${progress}%`,
                background: '#1B3A6B',
                transition: 'width 0.03s linear',
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <p className="text-slate-400" style={{ fontSize: '1rem' }}>
        Skin-Sync by StarHealth Singapore · Powered by Graham's Natural Alternatives
      </p>
    </div>
  )
}
