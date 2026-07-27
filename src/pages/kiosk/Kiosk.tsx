import { useState, useEffect, useRef, useCallback } from 'react'
import type { KioskScreen, QuizAnswers } from './types'

import GlasshouseHome from './GlasshouseHome'
import KioskScan from './KioskScan'
import KioskQuiz from './KioskQuiz'
import KioskResult from './KioskResult'
import KioskThankYou from './KioskThankYou'
import ReturnScan from './ReturnScan'
import ReturnVerify from './ReturnVerify'
import ReturnDrop from './ReturnDrop'
import ReturnReward from './ReturnReward'

const IDLE_MS = 30_000

export default function Kiosk() {
  const [screen, setScreen] = useState<KioskScreen>({ flow: 'home' })
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [visible, setVisible] = useState(true)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tapTimes = useRef<number[]>([])
  const [tapHint, setTapHint] = useState(false)

  const transition = useCallback((next: KioskScreen) => {
    setVisible(false)
    setTimeout(() => {
      setScreen(next)
      setVisible(true)
    }, 300)
  }, [])

  const goHome = useCallback(() => {
    setAnswers({})
    transition({ flow: 'home' })
  }, [transition])

  const resetIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current)
    idleTimer.current = setTimeout(goHome, IDLE_MS)
  }, [goHome])

  useEffect(() => {
    resetIdle()
    window.addEventListener('pointerdown', resetIdle)
    return () => {
      window.removeEventListener('pointerdown', resetIdle)
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [resetIdle])

  const handleLogoTap = () => {
    const now = Date.now()
    tapTimes.current = [...tapTimes.current, now].filter(t => now - t < 2000)
    if (tapTimes.current.length === 2) {
      setTapHint(true)
      setTimeout(() => setTapHint(false), 1500)
    }
    if (tapTimes.current.length >= 3) {
      tapTimes.current = []
      setTapHint(false)
      goHome()
    }
  }

  const renderScreen = () => {
    if (screen.flow === 'home') {
      return (
        <GlasshouseHome
          onAssessment={() => transition({ flow: 'assessment', screen: 'scan' })}
          onReturn={() => transition({ flow: 'return', screen: 'scan' })}
        />
      )
    }

    if (screen.flow === 'assessment') {
      if (screen.screen === 'scan') return <KioskScan onDone={() => transition({ flow: 'assessment', screen: 'quiz' })} />
      if (screen.screen === 'quiz') return <KioskQuiz answers={answers} setAnswers={setAnswers} onDone={() => transition({ flow: 'assessment', screen: 'result' })} />
      if (screen.screen === 'result') return <KioskResult answers={answers} onDone={() => transition({ flow: 'assessment', screen: 'thankyou' })} onReset={() => { setAnswers({}); transition({ flow: 'assessment', screen: 'quiz' }) }} />
      if (screen.screen === 'thankyou') return <KioskThankYou onDone={goHome} />
    }

    if (screen.flow === 'return') {
      if (screen.screen === 'scan') return <ReturnScan onDone={() => transition({ flow: 'return', screen: 'verify' })} onBack={goHome} />
      if (screen.screen === 'verify') return <ReturnVerify onDone={() => transition({ flow: 'return', screen: 'reward' })} onBack={() => transition({ flow: 'return', screen: 'scan' })} />
      if (screen.screen === 'drop') return <ReturnDrop onDone={() => transition({ flow: 'return', screen: 'reward' })} />
      if (screen.screen === 'reward') return <ReturnReward onDone={goHome} />
    }

    return null
  }

  return (
    <div className="kiosk-screen bg-white select-none" style={{ touchAction: 'none', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Hidden logo tap zone */}
      <div
        className="fixed top-4 left-4 z-50 cursor-pointer"
        onPointerDown={handleLogoTap}
      >
        <img src="/starhealth-logo.jpg" alt="" className="h-8 w-auto object-contain opacity-20" />
      </div>

      {tapHint && (
        <div className="fixed top-16 left-4 z-50 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-red-500 shadow-lg animate-fade-in">
          Tap once more to exit
        </div>
      )}

      <div
        className="w-full h-full transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {renderScreen()}
      </div>
    </div>
  )
}
