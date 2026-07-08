import { useEffect, useRef, useState } from 'react'
import { GREEN, GREEN_DARK } from './types'

interface Props {
  onDone: () => void
  onBack: () => void
}

export default function ReturnScan({ onDone, onBack }: Props) {
  const [progress, setProgress] = useState(0)
  const [scanning, setScanning] = useState(true)
  const laserRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const start = Date.now()
    const duration = 3500
    const tick = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / duration) * 100, 100)
      setProgress(pct)
      if (pct >= 100) {
        clearInterval(tick)
        setScanning(false)
        setTimeout(onDone, 600)
      }
    }, 30)
    return () => clearInterval(tick)
  }, [onDone])

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-10 py-6 border-b" style={{ borderColor: '#E8F5E9' }}>
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
          ♻️ Smart-Loop Return
        </div>
        <button onClick={onBack} className="text-slate-400 font-medium text-sm hover:text-slate-600 px-4 py-2 rounded-lg border border-slate-200">
          ← Cancel
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-12">
        <h1 className="text-4xl font-bold text-center" style={{ color: GREEN_DARK }}>
          Scan Your Graham's Packaging
        </h1>
        <p className="text-slate-500 text-xl text-center max-w-md">
          Hold the barcode on your empty Graham's product in front of the scanner
        </p>

        {/* Barcode scanner frame */}
        <div className="relative" style={{ width: 340, height: 220 }}>
          {/* Corners */}
          {[
            { top: 0, left: 0, borderTop: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}` },
            { top: 0, right: 0, borderTop: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}` },
            { bottom: 0, left: 0, borderBottom: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}` },
            { bottom: 0, right: 0, borderBottom: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}` },
          ].map((style, i) => (
            <div key={i} className="absolute w-8 h-8" style={style} />
          ))}

          {/* Background */}
          <div className="absolute inset-4 rounded" style={{ background: 'rgba(22,163,74,0.04)' }} />

          {/* Barcode lines (decorative) */}
          <div className="absolute inset-4 flex items-center justify-center gap-1 opacity-10">
            {Array.from({ length: 22 }).map((_, i) => (
              <div key={i} className="h-16 rounded-sm" style={{ width: i % 3 === 0 ? 3 : 1.5, background: GREEN_DARK }} />
            ))}
          </div>

          {/* Laser line */}
          {scanning && (
            <div
              ref={laserRef}
              className="absolute left-4 right-4 h-0.5 rounded-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${GREEN}, transparent)`,
                top: `${16 + (progress / 100) * (220 - 32)}px`,
                transition: 'top 0.03s linear',
                boxShadow: `0 0 8px 2px ${GREEN}88`,
              }}
            />
          )}

          {/* Done checkmark */}
          {!scanning && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl animate-scale-in">✅</div>
            </div>
          )}
        </div>

        <p className="text-slate-400 text-lg">
          {scanning ? 'Scanning barcode…' : 'Product recognised!'}
        </p>

        {/* Accepted brands */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase">Accepted Packaging</p>
          <div className="flex gap-3">
            {["Graham's Eczema Cream", "Graham's Baby Cream", "Graham's Rosacea Cream", "Graham's Shampoo"].map(p => (
              <span key={p} className="px-3 py-1.5 rounded-full text-xs font-medium text-white" style={{ background: GREEN }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-10 py-4 text-center text-xs text-slate-400 border-t" style={{ borderColor: '#E8F5E9' }}>
        Glasshouse Station by StarHealth Singapore · Sustainable packaging programme
      </div>
    </div>
  )
}
