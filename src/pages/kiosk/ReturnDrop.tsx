import { useEffect, useState } from 'react'
import { GREEN, GREEN_DARK } from './types'

interface Props {
  onDone: () => void
}

export default function ReturnDrop({ onDone }: Props) {
  const [dropped, setDropped] = useState(false)

  useEffect(() => {
    // Auto-confirm after 6 seconds (simulates sensor detection)
    const t = setTimeout(() => {
      setDropped(true)
      setTimeout(onDone, 1500)
    }, 5000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="kiosk-screen flex flex-col items-center justify-between py-12 px-12" style={{ background: '#F0FDF4' }}>
      <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />

      <div className="flex flex-col items-center text-center gap-8">
        <h1 className="text-4xl font-bold" style={{ color: GREEN_DARK }}>
          {dropped ? 'Package Received! 🎉' : 'Drop Your Empty Packaging'}
        </h1>
        <p className="text-xl text-slate-500 max-w-md">
          {dropped
            ? 'Thank you for recycling! Calculating your reward…'
            : 'Place your empty Graham\'s packaging into the slot below'}
        </p>

        {/* Bin graphic */}
        <div className="relative" style={{ width: 220, height: 280 }}>
          {/* Bin body */}
          <div
            className="absolute bottom-0 left-8 right-8 rounded-b-2xl"
            style={{
              height: 220,
              background: dropped ? GREEN : `linear-gradient(180deg, #BBF7D0, ${GREEN})`,
              transition: 'background 0.5s ease',
              boxShadow: `0 8px 32px ${GREEN}44`,
            }}
          >
            {/* Recycling symbol */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ fontSize: '5rem', opacity: 0.3 }}>♻</div>
          </div>

          {/* Slot */}
          <div
            className="absolute top-10 left-4 right-4 h-6 rounded-full border-4 flex items-center justify-center"
            style={{
              borderColor: dropped ? GREEN : GREEN_DARK,
              background: 'white',
              transition: 'all 0.3s ease',
            }}
          >
            <div className="w-16 h-1 rounded-full" style={{ background: dropped ? GREEN : '#6B7280' }} />
          </div>

          {/* Bouncing arrow */}
          {!dropped && (
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                top: -20,
                fontSize: '2.5rem',
                animation: 'bounce-arrow 1s ease-in-out infinite',
              }}
            >
              ⬇️
            </div>
          )}
        </div>

        <style>{`
          @keyframes bounce-arrow {
            0%, 100% { transform: translateX(-50%) translateY(0); }
            50% { transform: translateX(-50%) translateY(10px); }
          }
        `}</style>

        {!dropped && (
          <div
            className="px-6 py-3 rounded-2xl text-sm font-medium text-white"
            style={{ background: '#6B7280' }}
          >
            Waiting for package drop… (sensor active)
          </div>
        )}

        {/* Manual confirm button for demo */}
        {!dropped && (
          <button
            onClick={() => { setDropped(true); setTimeout(onDone, 1500) }}
            className="mt-2 px-8 py-4 rounded-2xl text-white text-xl font-bold active:scale-95 transition-transform"
            style={{ background: GREEN }}
          >
            ✓ Package Dropped — Confirm
          </button>
        )}
      </div>

      <div className="text-center text-xs text-slate-400">
        <p>Only empty Graham's Natural Alternatives packaging · Non-recyclable items will be rejected</p>
      </div>
    </div>
  )
}
