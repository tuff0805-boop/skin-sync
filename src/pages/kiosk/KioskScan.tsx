import { useEffect, useState } from 'react'
import { NAVY } from './types'

interface Props {
  onDone: () => void
}

export default function KioskScan({ onDone }: Props) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'scanning' | 'analysing'>('scanning')

  useEffect(() => {
    const start = Date.now()
    const duration = 3000
    const tick = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / duration) * 100, 100)
      setProgress(pct)
      if (pct >= 40) setPhase('analysing')
      if (pct >= 100) {
        clearInterval(tick)
        setTimeout(onDone, 400)
      }
    }, 30)
    return () => clearInterval(tick)
  }, [onDone])

  const ringSize = 280

  return (
    <div className="kiosk-screen flex flex-col items-center justify-between py-12 px-8 bg-white">
      <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-14 w-auto object-contain" />

      <div className="flex flex-col items-center text-center">
        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-6 tracking-widest uppercase text-white"
          style={{ background: NAVY }}
        >
          Glasshouse Station · Biometric Skin Assessment
        </div>
        <h1 className="font-bold mb-4" style={{ color: NAVY, fontSize: '3rem' }}>
          Place Your Hand on the Scanner
        </h1>
        <p className="text-slate-500 mb-14" style={{ fontSize: '1.4rem' }}>
          Non-invasive · No chemicals · Results in seconds
        </p>

        <div className="relative flex items-center justify-center mb-14" style={{ width: ringSize, height: ringSize }}>
          <div className="absolute rounded-full animate-ping-slow" style={{ width: ringSize + 40, height: ringSize + 40, border: '2px solid rgba(27,58,107,0.15)' }} />
          <div className="absolute rounded-full animate-ping-slower" style={{ width: ringSize + 80, height: ringSize + 80, border: '2px solid rgba(27,58,107,0.08)' }} />
          <svg width={ringSize} height={ringSize} className="absolute" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={ringSize / 2} cy={ringSize / 2} r={(ringSize / 2) - 10} fill="none" stroke="#EEF2F8" strokeWidth="12" />
            <circle cx={ringSize / 2} cy={ringSize / 2} r={(ringSize / 2) - 10} fill="none" stroke={NAVY} strokeWidth="12" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * ((ringSize / 2) - 10)}`}
              strokeDashoffset={`${2 * Math.PI * ((ringSize / 2) - 10) * (1 - progress / 100)}`}
              style={{ transition: 'stroke-dashoffset 0.03s linear' }}
            />
          </svg>
          <div className="relative flex flex-col items-center justify-center">
            <div style={{ fontSize: '4rem' }}>🖐️</div>
            <p className="font-semibold mt-2" style={{ color: NAVY, fontSize: '1rem' }}>
              {phase === 'scanning' ? 'Hold still…' : 'Analysing…'}
            </p>
          </div>
        </div>

        <div className="w-80">
          <div className="flex justify-between mb-2">
            <span className="text-slate-500 font-medium" style={{ fontSize: '1.1rem' }}>
              {phase === 'scanning' ? 'Scanning your skin...' : 'Analysing your skin...'}
            </span>
            <span className="font-bold" style={{ color: NAVY, fontSize: '1.1rem' }}>{Math.round(progress)}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: NAVY, transition: 'width 0.03s linear' }} />
          </div>
        </div>
      </div>

      <p className="text-slate-400" style={{ fontSize: '1rem' }}>
        Glasshouse Station by StarHealth Singapore · Powered by Graham's Natural Alternatives
      </p>
    </div>
  )
}
