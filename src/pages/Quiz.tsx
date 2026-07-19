import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

interface Question {
  id: string
  question: string
  subtext?: string
  options: { value: string; label: string; emoji: string }[]
}

const questions: Question[] = [
  {
    id: 'area',
    question: 'Where does your skin concern mainly appear?',
    subtext: 'Select the area that\'s most affected.',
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
    subtext: 'Choose the one that describes your skin best.',
    options: [
      { value: 'eczema', label: 'Itchy, dry red patches', emoji: '🔴' },
      { value: 'rosacea', label: 'Redness and flushing', emoji: '🌸' },
      { value: 'flaking', label: 'Flaking and irritation', emoji: '❄️' },
      { value: 'dryness', label: 'General dryness', emoji: '🏜️' },
    ],
  },
  {
    id: 'who',
    question: 'Who is this assessment for?',
    subtext: 'We\'ll tailor the recommendation accordingly.',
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
    subtext: 'This helps us understand your treatment history.',
    options: [
      { value: 'currently', label: 'Yes, currently using', emoji: '💊' },
      { value: 'looking', label: 'Yes, looking for an alternative', emoji: '🔍' },
      { value: 'never', label: 'Never used steroids', emoji: '✅' },
      { value: 'unsure', label: 'Not sure', emoji: '🤔' },
    ],
  },
  {
    id: 'severity',
    question: 'How severe is your skin condition?',
    subtext: 'Be honest — it helps us find the right strength for you.',
    options: [
      { value: 'mild', label: 'Mild — occasional flare-ups', emoji: '🟡' },
      { value: 'moderate', label: 'Moderate — frequent flare-ups', emoji: '🟠' },
      { value: 'severe', label: 'Severe — daily impact on life', emoji: '🔴' },
      { value: 'remission', label: 'In remission, maintaining', emoji: '🟢' },
    ],
  },
]

export default function Quiz() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const isBoothMode = searchParams.get('mode') === 'booth'

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [animating, setAnimating] = useState(false)

  const question = questions[current]
  const progress = ((current) / questions.length) * 100
  const isLast = current === questions.length - 1

  const handleSelect = (value: string) => setSelected(value)

  const handleNext = () => {
    if (!selected) return
    const newAnswers = { ...answers, [question.id]: selected }
    setAnswers(newAnswers)

    if (isLast) {
      // Pass booth mode through to the result page via state
      navigate('/result', { state: { answers: newAnswers, boothMode: isBoothMode } })
      return
    }

    setAnimating(true)
    setTimeout(() => {
      setCurrent((c) => c + 1)
      setSelected(null)
      setAnimating(false)
    }, 200)
  }

  const handleBack = () => {
    if (current === 0) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent((c) => c - 1)
      setSelected(answers[questions[current - 1].id] ?? null)
      setAnimating(false)
    }, 150)
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-xl mx-auto">

        {/* Booth mode welcome banner */}
        {isBoothMode && (
          <div
            className="rounded-2xl px-5 py-4 mb-6 text-white text-center shadow-sm"
            style={{ background: '#1B3A6B' }}
          >
            <p className="text-sm font-bold mb-0.5">🎪 Graham's Natural Alternatives Sampling Booth</p>
            <p className="text-xs text-blue-200">
              Complete your skin assessment to receive your matched product sample today
            </p>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm text-slate-500 font-medium mb-1">
            Question {current + 1} of {questions.length}
          </p>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-slate-400">Skin Assessment</span>
            <span className="text-xs text-brand-navy font-medium">{Math.round(progress)}% complete</span>
          </div>
        </div>

        {/* Question card */}
        <div
          className={cn(
            'bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 transition-all duration-200',
            animating ? 'opacity-0 translate-x-2' : 'opacity-100 translate-x-0'
          )}
        >
          <h2 className="text-xl md:text-2xl font-bold text-[#1A1A2E] mb-2">
            {question.question}
          </h2>
          {question.subtext && (
            <p className="text-[#4A5568] text-sm mb-6">{question.subtext}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className={cn(
                  'relative flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-150 hover:border-brand-navy hover:bg-brand-light group',
                  selected === opt.value
                    ? 'border-brand-navy bg-brand-light shadow-sm'
                    : 'border-slate-200 bg-white'
                )}
              >
                <span className="text-2xl leading-none">{opt.emoji}</span>
                <span className={cn(
                  'font-medium text-sm leading-tight',
                  selected === opt.value ? 'text-brand-navy' : 'text-slate-700'
                )}>
                  {opt.label}
                </span>
                {selected === opt.value && (
                  <CheckCircle2 className="w-4 h-4 text-brand-navy absolute top-3 right-3" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              disabled={current === 0}
              className="text-slate-500"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <Button
              size="default"
              onClick={handleNext}
              disabled={!selected}
              className={cn(!selected && 'opacity-50 cursor-not-allowed')}
            >
              {isLast ? 'See My Results' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {questions.map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i < current ? 'w-6 bg-brand-navy/60' :
                i === current ? 'w-6 bg-brand-navy' :
                'w-3 bg-slate-200'
              )}
            />
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-4">
          Your answers are private and used only to personalise your product recommendation.
        </p>
      </div>
    </div>
  )
}
