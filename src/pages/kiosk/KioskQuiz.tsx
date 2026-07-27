import { useState } from 'react'
import type { QuizAnswers } from './types'
import { NAVY } from './types'

// Q3 option values extend the symptom field — 'scalp_itch' and 'cracked' are new
interface Question {
  id: keyof QuizAnswers
  question: string
  subtext?: string
  options: { value: string; label: string; emoji: string }[]
}

const questions: Question[] = [
  {
    id: 'who',
    question: 'Who is this for?',
    options: [
      { value: 'baby',    label: 'My baby (under 2 years old)',       emoji: '👶' },
      { value: 'child',   label: 'My young child (2–12 years old)',    emoji: '🧒' },
      { value: 'adult',   label: 'Myself — teenager or adult',         emoji: '🧑' },
      { value: 'elderly', label: 'An elderly family member',           emoji: '👴' },
    ],
  },
  {
    id: 'area',
    question: 'Where is the skin concern?',
    options: [
      { value: 'body',     label: 'Body (arms, legs, torso, hands)', emoji: '🏃' },
      { value: 'face',     label: 'Face or around the eyes',         emoji: '😌' },
      { value: 'scalp',    label: 'Scalp or hairline',               emoji: '💆' },
      { value: 'multiple', label: 'Multiple areas',                  emoji: '🔄' },
    ],
  },
  {
    id: 'symptom',
    question: 'What does the skin look like?',
    options: [
      { value: 'eczema',     label: 'Very dry, flaky, or itchy skin',              emoji: '🔴' },
      { value: 'rosacea',    label: 'Red patches or redness on face',              emoji: '🌸' },
      { value: 'scalp_itch', label: 'Itchy, flaky scalp',                          emoji: '❄️' },
      { value: 'cracked',    label: 'Cracked or broken skin from scratching',      emoji: '⚡' },
    ],
  },
  {
    id: 'steroid',
    question: 'Have you tried steroid creams before?',
    subtext: 'This helps us confirm this is the right switch for you.',
    options: [
      { value: 'yes',    label: 'Yes — I want a steroid-free alternative', emoji: '💊' },
      { value: 'no',     label: 'No — this is my first treatment',         emoji: '✅' },
      { value: 'unsure', label: 'Not sure',                                emoji: '🤔' },
    ],
  },
]

const TOTAL = questions.length

interface Props {
  answers: QuizAnswers
  setAnswers: (a: QuizAnswers) => void
  onDone: () => void
}

export default function KioskQuiz({ answers, setAnswers, onDone }: Props) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const question = questions[current]
  const isLast = current === TOTAL - 1
  const progress = ((current + 1) / TOTAL) * 100

  const advance = (newAnswers: QuizAnswers) => {
    setDirection('forward')
    setAnimating(true)
    setTimeout(() => {
      setAnswers(newAnswers)
      if (isLast) {
        onDone()
      } else {
        setCurrent(c => c + 1)
      }
      setAnimating(false)
    }, 220)
  }

  const handleSelect = (value: string) => {
    advance({ ...answers, [question.id]: value })
  }

  const handleBack = () => {
    if (current === 0) return
    setDirection('back')
    setAnimating(true)
    setTimeout(() => {
      setCurrent(c => c - 1)
      setAnimating(false)
    }, 180)
  }

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-10 py-5 border-b shrink-0" style={{ borderColor: '#EEF2F8' }}>
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />

        {/* Progress bar */}
        <div className="flex-1 mx-10">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-semibold" style={{ color: NAVY, fontSize: '1rem' }}>
              Question {current + 1} of {TOTAL}
            </span>
            <span className="text-slate-400" style={{ fontSize: '0.9rem' }}>
              Skin Assessment
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-400 ease-out"
              style={{ width: `${progress}%`, background: NAVY }}
            />
          </div>
        </div>

        <div style={{ width: 120 }} />
      </div>

      {/* Question area */}
      <div
        className="flex-1 flex flex-col justify-center px-14 py-8"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating
            ? `translateX(${direction === 'forward' ? '20px' : '-20px'})`
            : 'translateX(0)',
          transition: 'opacity 0.22s ease, transform 0.22s ease',
        }}
      >
        <h2
          className="font-bold text-[#1A1A2E] mb-3"
          style={{ fontSize: '2.4rem', lineHeight: 1.15 }}
        >
          {question.question}
        </h2>
        {question.subtext && (
          <p className="text-slate-400 mb-8" style={{ fontSize: '1.15rem' }}>
            {question.subtext}
          </p>
        )}

        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: question.options.length === 3 ? '1fr 1fr 1fr' : '1fr 1fr' }}
        >
          {question.options.map(opt => (
            <button
              key={opt.value}
              onPointerDown={() => handleSelect(opt.value)}
              className="flex items-center gap-4 rounded-2xl border-2 text-left transition-all duration-150 active:scale-95 select-none"
              style={{
                padding: '1.4rem 1.8rem',
                minHeight: '90px',
                borderColor: answers[question.id] === opt.value ? NAVY : '#E2E8F0',
                background: answers[question.id] === opt.value ? '#EEF2F8' : '#FAFBFF',
              }}
            >
              <span style={{ fontSize: '2.2rem', lineHeight: 1, flexShrink: 0 }}>{opt.emoji}</span>
              <span
                className="font-semibold leading-snug"
                style={{
                  fontSize: '1.3rem',
                  color: answers[question.id] === opt.value ? NAVY : '#1A1A2E',
                }}
              >
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer / back */}
      <div className="px-10 py-5 border-t flex items-center shrink-0" style={{ borderColor: '#EEF2F8' }}>
        <button
          onPointerDown={handleBack}
          disabled={current === 0}
          className="flex items-center gap-2 font-medium text-slate-400 disabled:opacity-20 select-none transition-opacity"
          style={{ fontSize: '1.3rem', minHeight: '56px', padding: '0 1rem' }}
        >
          ← Back
        </button>

        {/* Step dots */}
        <div className="flex items-center gap-2 mx-auto">
          {questions.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 28 : 10,
                height: 10,
                background: i < current ? `${NAVY}99` : i === current ? NAVY : '#E2E8F0',
              }}
            />
          ))}
        </div>

        <div style={{ width: 120 }} />
      </div>
    </div>
  )
}
