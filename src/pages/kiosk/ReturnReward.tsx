import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { supabase } from '@/lib/supabase'
import { GREEN, GREEN_DARK } from './types'

interface Props {
  onDone: () => void
}

const CONFETTI_COLORS = ['#16A34A', '#22C55E', '#86EFAC', '#1B3A6B', '#C8102E', '#FCD34D', '#FBBF24']

function Confetti() {
  const pieces = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.2,
    duration: 2.5 + Math.random() * 1.5,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.left}%`,
            top: -20,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            transform: `rotate(${p.rotate}deg)`,
            animation: `confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes confetti-fall {
          0% { top: -20px; opacity: 1; transform: rotate(0deg) translateX(0); }
          100% { top: 110vh; opacity: 0.3; transform: rotate(720deg) translateX(${Math.random() > 0.5 ? 60 : -60}px); }
        }
      `}</style>
    </div>
  )
}

export default function ReturnReward({ onDone }: Props) {
  const [totalReturns, setTotalReturns] = useState<number | null>(null)
  const [showConfetti, setShowConfetti] = useState(true)
  const VOUCHER_CODE = 'SMARTLOOP5'

  useEffect(() => {
    // Insert this return and fetch total count
    const record = async () => {
      await supabase.from('smart_loop_returns').insert({ returned_at: new Date().toISOString() })
      const { count } = await supabase.from('smart_loop_returns').select('*', { count: 'exact', head: true })
      setTotalReturns(count ?? 0)
    }
    record()

    const t1 = setTimeout(() => setShowConfetti(false), 3500)
    const t2 = setTimeout(onDone, 20000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  return (
    <div className="kiosk-screen flex flex-col" style={{ background: `linear-gradient(160deg, #F0FDF4 0%, #DCFCE7 100%)` }}>
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="flex items-center justify-between px-10 py-6 border-b" style={{ borderColor: '#BBF7D0' }}>
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
          ♻️ Smart-Loop Reward Unlocked!
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Returning in</p>
          <p className="font-bold text-slate-500 text-lg">20s</p>
        </div>
      </div>

      <div className="flex-1 flex gap-0">
        {/* Left — reward info */}
        <div className="flex-1 flex flex-col justify-center px-14 gap-6">
          <div className="text-7xl" style={{ lineHeight: 1 }}>🎉</div>

          <div>
            <h1 className="text-5xl font-bold mb-3" style={{ color: GREEN_DARK }}>
              You've earned $5 off!
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Thank you for returning your empty Graham's packaging. Your voucher code is ready to use on Shopee or in-store.
            </p>
          </div>

          {/* Voucher */}
          <div
            className="rounded-2xl p-6 border-2 border-dashed"
            style={{ borderColor: GREEN, background: 'white' }}
          >
            <p className="text-sm font-semibold text-slate-500 mb-2 tracking-widest uppercase">Your Voucher Code</p>
            <p className="text-4xl font-bold tracking-widest mb-3" style={{ color: GREEN_DARK, fontFamily: 'monospace' }}>
              {VOUCHER_CODE}
            </p>
            <p className="text-sm text-slate-400">Valid 30 days · Min spend $30 · One-time use · Graham's products only</p>
          </div>

          {/* Impact counter */}
          {totalReturns !== null && (
            <div className="flex items-center gap-4 py-4 px-6 rounded-2xl" style={{ background: '#DCFCE7' }}>
              <div className="text-4xl">🌱</div>
              <div>
                <p className="text-2xl font-bold" style={{ color: GREEN_DARK }}>
                  {totalReturns.toLocaleString()} packages returned
                </p>
                <p className="text-sm text-slate-500">across all Glasshouse Station units island-wide</p>
              </div>
            </div>
          )}
        </div>

        {/* Right — QR */}
        <div className="flex flex-col justify-center items-center gap-6 px-12" style={{ minWidth: 300 }}>
          <div
            className="flex flex-col items-center rounded-2xl p-7 border-2 text-center w-full"
            style={{ borderColor: GREEN, background: 'white' }}
          >
            <QRCodeSVG
              value="https://shopee.sg/starhealth"
              size={180}
              fgColor={GREEN_DARK}
              bgColor="transparent"
              level="M"
            />
            <p className="font-bold mt-4 text-lg" style={{ color: GREEN_DARK }}>
              Redeem on Shopee
            </p>
            <p className="text-slate-400 text-sm mt-1">shopee.sg/starhealth</p>
            <div className="mt-3 px-4 py-2 rounded-xl text-sm font-bold text-white w-full" style={{ background: GREEN }}>
              Use code: {VOUCHER_CODE}
            </div>
          </div>

          <button
            onClick={onDone}
            className="w-full py-4 rounded-2xl font-bold text-xl text-white active:scale-95 transition-transform"
            style={{ background: GREEN_DARK }}
          >
            Done — Return to Home
          </button>
        </div>
      </div>

      <div className="px-10 py-3 text-center text-xs text-slate-400 border-t" style={{ borderColor: '#BBF7D0' }}>
        Glasshouse Station by StarHealth Singapore · ♻️ Together for a greener future
      </div>
    </div>
  )
}
