import { useState } from 'react'
import { KioskScreen, QuizAnswers } from './types'
import { cn } from '@/lib/utils'

interface Question {
  id: keyof QuizAnswers
  question: string
  options: { value: string; label: string; emoji: string }[]
}

const questions: Question[] = [
  {
    id: 'area',
    question: 'Where does your skin concern mainly appear?',
    options: [
      { value: 'body', label: 'Body', emoji: '🏃' },
      { value: 'face', label: 'Face', emoji: '😌' },
      { value: 'scalp', label: 'Scalp', emoji: '💆' },
      { value: 'all', label: 'All over', emoji: '🔄' },
    ],
  },
  {
    id: 'symptom',
    question: 'What is your main symptom?',
    options: [
      { value: 'eczema', label: 'Itchy, dry red patches', emoji: '🔴' },
      { value: 'rosacea', label: 'Redness and flushing', emoji: '🌸' },
      { value: 'flaking', label: 'Flaking and irritation', emoji: '❄️' },
      { value: 'dryness', label: 'General dryness', emoji: '🏜️' },
    ],
  },
  {
    id: 'who',
    question: 'Who is this for?',
    options: [
      { value: 'adult', label: 'Myself (adult)', emoji: '👤' },
      { value: 'child', label: 'My child (2–12 yrs)', emoji: '👧' },
      { value: 'baby', label: 'My baby (under 2)', emoji: '👶' },
      { value: 'family', label: 'Whole family', emoji: '👨‍👩‍👧' },
    ],
  },
  {
    id: 'steroid',
    question: 'Have you used steroid creams before?',
    options: [
      { value: 'currently', label: 'Yes, currently using', emoji: '💊' },
      { value: 'looking', label: 'Looking for an alternative', emoji: '🔍' },
      { value: 'never', label: 'Never used steroids', emoji: '✅' },
      { value: 'unsure', label: 'Not sure', emoji: '🤔' },
    ],
  },
  {
    id: 'severity',
    question: 'How severe is your condition?',
    options: [
      { value: 'mild', label: 'Mild — occasional', emoji: '🟡' },
      { value: 'moderate', label: 'Moderate — frequent', emoji: '🟠' },
      { value: 'severe', label: 'Severe — daily impact', emoji: '🔴' },
      { value: 'remission', label: 'In remission', emoji: '🟢' },
    ],
  },
]

interface Props {
  onComplete: (answers: QuizAnswers) => void
  onAdvance: (screen: KioskScreen) => void
  onLogoTap: () => void
}

export default function KioskQuiz({ onComplete, onLogoTap }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [animating, setAnimating] = useState(false)

  const question = questions[current]
  const isLast = current === questions.length - 1

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers, [question.id]: value }
    setAnswers(newAnswers)

    setAnimating(true)
    setTimeout(() => {
      if (isLast) {
        onComplete(newAnswers)
      } else {
        setCurrent((c) => c + 1)
      }
      setAnimating(false)
    }, 250)
  }

  const handleBack = () => {
    if (current === 0) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent((c) => c - 1)
      setAnimating(false)
    }, 150)
  }

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-10 py-6 border-b"
        style={{ borderColor: '#EEF2F8' }}
      >
        <button onClick={onLogoTap} className="focus:outline-none select-none">
          <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-3">
          {questions.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 36 : 12,
                height: 12,
                background: i <= current ? '#1B3A6B' : '#EEF2F8',
              }}
            />
          ))}
        </div>

        <div className="text-right">
          <p className="font-bold" style={{ color: '#1B3A6B', fontSize: '1.2rem' }}>
            {current + 1} / {questions.length}
          </p>
          <p className="text-slate-400" style={{ fontSize: '0.9rem' }}>questions</p>
        </div>
      </div>

      {/* Question area */}
      <div
        className={cn(
          'flex-1 flex flex-col justify-center px-14 py-8 transition-all duration-250',
          animating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'
        )}
      >
        <h2
          className="font-bold text-[#1A1A2E] mb-10"
          style={{ fontSize: '2.4rem', lineHeight: 1.2 }}
        >
          {question.question}
        </h2>

        <div className="grid grid-cols-2 gap-5">
          {question.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={cn(
                'flex items-center gap-5 rounded-2xl border-2 text-left transition-all duration-150 active:scale-98 select-none',
                answers[question.id] === opt.value
                  ? 'border-brand-navy bg-brand-light'
                  : 'border-slate-200 bg-white hover:border-brand-navy/40 hover:bg-brand-light/50'
              )}
              style={{ padding: '1.4rem 2rem', minHeight: '90px' }}
            >
              <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>{opt.emoji}</span>
              <span
                className="font-semibold"
                style={{
                  fontSize: '1.4rem',
                  color: answers[question.id] === opt.value ? '#1B3A6B' : '#1A1A2E',
                }}
              >
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Back button */}
      <div className="px-10 py-6 border-t" style={{ borderColor: '#EEF2F8' }}>
        <button
          onClick={handleBack}
          disabled={current === 0}
          className="flex items-center gap-2 font-medium text-slate-400 disabled:opacity-30 focus:outline-none select-none"
          style={{ fontSize: '1.3rem', minHeight: '60px', padding: '0 1rem' }}
        >
          ← Back
        </button>
      </div>
    </div>
  )
}
