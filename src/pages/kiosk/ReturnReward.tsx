import { useEffect, useState } from 'react'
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
    drift: Math.random() > 0.5 ? 60 : -60,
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
            animation: `confetti-fall-${p.id} ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
      <style>{
        pieces.map(p => `
          @keyframes confetti-fall-${p.id} {
            0%   { top: -20px; opacity: 1; transform: rotate(0deg) translateX(0); }
            100% { top: 110vh; opacity: 0.3; transform: rotate(720deg) translateX(${p.drift}px); }
          }
        `).join('')
      }</style>
    </div>
  )
}

export default function ReturnReward({ onDone }: Props) {
  const [countdown, setCountdown] = useState(10)
  const [showConfetti, setShowConfetti] = useState(true)
  const [totalReturns, setTotalReturns] = useState<number | null>(null)

  useEffect(() => {
    const record = async () => {
      await supabase.from('smart_loop_returns').insert({ returned_at: new Date().toISOString() })
      const { count } = await supabase
        .from('smart_loop_returns')
        .select('*', { count: 'exact', head: true })
      setTotalReturns(count ?? 0)
    }
    record()

    // Confetti fades after 3.5s
    const confettiTimer = setTimeout(() => setShowConfetti(false), 3500)

    // 10-second countdown
    const countdownInterval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) {
          clearInterval(countdownInterval)
          onDone()
          return 0
        }
        return c - 1
      })
    }, 1000)

    return () => {
      clearTimeout(confettiTimer)
      clearInterval(countdownInterval)
    }
  }, [onDone])

  return (
    <div
      className="kiosk-screen flex flex-col"
      style={{ background: `linear-gradient(160deg, #F0FDF4 0%, #DCFCE7 100%)` }}
    >
      {showConfetti && <Confetti />}

      {/* Header */}
      <div
        className="flex items-center justify-between px-10 py-6 border-b"
        style={{ borderColor: '#BBF7D0' }}
      >
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
          ♻️ Smart-Loop Reward Unlocked!
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Returning to home in</p>
          <p className="font-bold text-2xl" style={{ color: GREEN_DARK }}>{countdown}s</p>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-12 text-center">
        {/* Checkmark */}
        <div
          className="w-32 h-32 rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: GREEN }}
        >
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path
              d="M14 32 L26 44 L50 20"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ strokeDasharray: 70, strokeDashoffset: 0, animation: 'draw-check 0.5s ease 0.1s forwards' }}
            />
          </svg>
          <style>{`
            @keyframes draw-check {
              from { stroke-dashoffset: 70; }
              to   { stroke-dashoffset: 0; }
            }
          `}</style>
        </div>

        <div>
          <h1 className="text-5xl font-bold mb-4" style={{ color: GREEN_DARK }}>
            Return Confirmed!
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-lg mx-auto">
            Thank you for recycling your Graham's product. Your{' '}
            <strong style={{ color: GREEN_DARK }}>SGD 2 discount voucher</strong> has been added.
            Please place your empty product in the bin below.
          </p>
        </div>

        {/* Impact counter */}
        {totalReturns !== null && (
          <div
            className="flex items-center gap-4 py-4 px-8 rounded-2xl"
            style={{ background: '#DCFCE7', border: `1.5px solid ${GREEN}` }}
          >
            <div className="text-4xl">🌱</div>
            <div className="text-left">
              <p className="text-2xl font-bold" style={{ color: GREEN_DARK }}>
                {totalReturns.toLocaleString()} packages returned
              </p>
              <p className="text-sm text-slate-500">across all Glasshouse Station units island-wide</p>
            </div>
          </div>
        )}

        {/* Countdown bar */}
        <div className="w-full max-w-sm">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${(countdown / 10) * 100}%`, background: GREEN }}
            />
          </div>
          <p className="text-slate-400 text-sm mt-2">
            Returning to home in {countdown} second{countdown !== 1 ? 's' : ''}…
          </p>
        </div>
      </div>

      {/* Done button */}
      <div className="px-10 pb-8 flex justify-center">
        <button
          onPointerDown={onDone}
          className="px-12 py-4 rounded-2xl text-white text-xl font-bold active:scale-95 transition-transform shadow-lg"
          style={{ background: GREEN_DARK }}
        >
          Done — Return to Home
        </button>
      </div>

      <div
        className="px-10 py-3 text-center text-xs text-slate-400 border-t"
        style={{ borderColor: '#BBF7D0' }}
      >
        Glasshouse Station by StarHealth Singapore · ♻️ Together for a greener future
      </div>
    </div>
  )
}
