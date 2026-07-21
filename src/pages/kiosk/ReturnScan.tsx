import { GREEN, GREEN_DARK } from './types'

interface Props {
  onDone: () => void
  onBack: () => void
}

export default function ReturnScan({ onDone, onBack }: Props) {
  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-10 py-6 border-b" style={{ borderColor: '#E8F5E9' }}>
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
          ♻️ Smart-Loop Return
        </div>
        <button
          onPointerDown={onBack}
          className="text-slate-400 font-medium text-sm hover:text-slate-600 px-4 py-2 rounded-lg border border-slate-200"
        >
          ← Cancel
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-10 px-16">
        {/* Icon */}
        <div
          className="w-28 h-28 rounded-full flex items-center justify-center text-6xl shadow-lg"
          style={{ background: '#F0FDF4', border: `3px solid ${GREEN}` }}
        >
          ♻️
        </div>

        <div className="text-center max-w-lg">
          <h1 className="text-4xl font-bold mb-6" style={{ color: GREEN_DARK }}>
            Smart-Loop Packaging Return
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Scan your empty Graham's product to earn a discount voucher on your next purchase.
          </p>
          <div
            className="mt-6 rounded-2xl px-6 py-5 text-left"
            style={{ background: '#FEF9C3', border: '1.5px solid #FDE047' }}
          >
            <p className="text-base font-semibold text-amber-800 mb-1">Important</p>
            <p className="text-sm text-amber-700 leading-relaxed">
              If you place your product in the bin <strong>without scanning first</strong>, you will not receive any discount.
              Please complete the scan before dropping your item in.
            </p>
          </div>
        </div>

        {/* Start scan button */}
        <button
          onPointerDown={onDone}
          className="px-16 py-5 rounded-2xl text-white text-2xl font-bold shadow-xl active:scale-95 transition-transform"
          style={{ background: `linear-gradient(135deg, ${GREEN}, ${GREEN_DARK})` }}
        >
          Start Scan →
        </button>
      </div>

      <div className="px-10 py-4 text-center text-xs text-slate-400 border-t" style={{ borderColor: '#E8F5E9' }}>
        Glasshouse Station by StarHealth Singapore · Sustainable packaging programme
      </div>
    </div>
  )
}
