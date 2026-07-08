import { useEffect, useState } from 'react'
import { GREEN, GREEN_DARK } from './types'

interface Props {
  onDone: () => void
}

export default function ReturnVerify({ onDone }: Props) {
  const [phase, setPhase] = useState<'verifying' | 'done'>('verifying')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('done'), 1200)
    const t2 = setTimeout(onDone, 2400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  return (
    <div className="kiosk-screen flex flex-col items-center justify-center gap-10 px-12" style={{ background: '#F0FDF4' }}>
      <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />

      {/* Animated checkmark */}
      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        {/* Outer ring animation */}
        <div
          className="absolute rounded-full"
          style={{
            width: 200, height: 200,
            border: `6px solid ${GREEN}`,
            opacity: phase === 'done' ? 1 : 0.3,
            transition: 'all 0.6s ease',
            transform: phase === 'done' ? 'scale(1)' : 'scale(0.8)',
          }}
        />
        <div
          className="absolute rounded-full animate-ping-slow"
          style={{ width: 220, height: 220, border: `2px solid ${GREEN}44` }}
        />

        {/* Checkmark SVG */}
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36" fill={phase === 'done' ? GREEN : '#D1FAE5'} style={{ transition: 'fill 0.4s ease' }} />
          {phase === 'done' && (
            <path d="M22 40 L34 52 L58 28" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
              style={{ strokeDasharray: 60, strokeDashoffset: 0, animation: 'draw-check 0.4s ease forwards' }} />
          )}
        </svg>
      </div>

      <style>{`
        @keyframes draw-check {
          from { stroke-dashoffset: 60; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3" style={{ color: GREEN_DARK }}>
          {phase === 'verifying' ? 'Verifying Product…' : 'Product Verified! ✓'}
        </h1>
        <p className="text-xl text-slate-500">
          {phase === 'verifying' ? 'Checking your Graham\'s packaging…' : 'Graham\'s product recognised. Ready to return.'}
        </p>
      </div>

      {phase === 'done' && (
        <div
          className="px-8 py-4 rounded-2xl text-white text-xl font-bold animate-fade-in"
          style={{ background: GREEN }}
        >
          ♻️ Eligible for Smart-Loop Reward
        </div>
      )}
    </div>
  )
}
