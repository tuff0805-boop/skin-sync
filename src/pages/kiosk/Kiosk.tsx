import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { KioskScreen, QuizAnswers } from './types'
import KioskAttract from './KioskAttract'
import KioskScan from './KioskScan'
import KioskQuiz from './KioskQuiz'
import KioskResult from './KioskResult'
import KioskThankYou from './KioskThankYou'

const IDLE_TIMEOUT_MS = 30_000

export default function Kiosk() {
  const navigate = useNavigate()
  const [screen, setScreen] = useState<KioskScreen>('attract')
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [transitioning, setTransitioning] = useState(false)
  const [logoTaps, setLogoTaps] = useState(0)
  const logoTapTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Reset idle timer on any interaction
  const resetIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current)
    if (screen !== 'attract') {
      idleTimer.current = setTimeout(() => {
        advanceTo('attract')
      }, IDLE_TIMEOUT_MS)
    }
  }, [screen]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    window.addEventListener('pointerdown', resetIdle)
    resetIdle()
    return () => {
      window.removeEventListener('pointerdown', resetIdle)
      if (idleTimer.current) clearTimeout(idleTimer.current)
    }
  }, [resetIdle])

  const advanceTo = (next: KioskScreen) => {
    setTransitioning(true)
    setTimeout(() => {
      setScreen(next)
      if (next === 'attract') setAnswers({})
      setTransitioning(false)
    }, 300)
  }

  // Triple-tap logo to exit kiosk
  const handleLogoTap = () => {
    const next = logoTaps + 1
    setLogoTaps(next)

    if (logoTapTimer.current) clearTimeout(logoTapTimer.current)

    if (next >= 3) {
      setLogoTaps(0)
      navigate('/')
      return
    }

    logoTapTimer.current = setTimeout(() => setLogoTaps(0), 2000)
  }

  const handleQuizComplete = (quizAnswers: QuizAnswers) => {
    setAnswers(quizAnswers)
    advanceTo('result')
  }

  const sharedProps = {
    onAdvance: advanceTo,
    onLogoTap: handleLogoTap,
  }

  return (
    <div
      className="fixed inset-0 overflow-hidden select-none"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      {/* Screen fade transition */}
      <div
        className="w-full h-full transition-opacity duration-300"
        style={{ opacity: transitioning ? 0 : 1 }}
      >
        {screen === 'attract' && (
          <KioskAttract
            {...sharedProps}
            logoTapCount={logoTaps}
          />
        )}
        {screen === 'scan' && <KioskScan {...sharedProps} />}
        {screen === 'quiz' && (
          <KioskQuiz
            {...sharedProps}
            onComplete={handleQuizComplete}
          />
        )}
        {screen === 'result' && (
          <KioskResult
            {...sharedProps}
            answers={answers}
          />
        )}
        {screen === 'thankyou' && <KioskThankYou {...sharedProps} />}
      </div>

      {/* Staff exit hint — shows briefly after 2 taps */}
      {logoTaps === 2 && (
        <div
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-2 rounded-full text-white text-sm font-medium shadow-lg animate-fade-in"
          style={{ background: 'rgba(200,16,46,0.9)' }}
        >
          Tap logo once more to exit kiosk mode
        </div>
      )}
    </div>
  )
}
