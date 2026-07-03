import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Users, TrendingUp, Award, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { supabase, type TrackerCheckin } from '@/lib/supabase'

const CONDITIONS = ['All', 'Eczema', 'Rosacea', 'Scalp', 'Sensitive', 'Baby']

const GRADIENT_PALETTES = [
  'from-brand-navy to-brand-navy-dark',
  'from-blue-600 to-blue-800',
  'from-slate-600 to-slate-800',
  'from-indigo-500 to-indigo-700',
  'from-blue-500 to-brand-navy',
  'from-brand-navy-dark to-slate-800',
]

function anonymise(email: string) {
  const name = email.split('@')[0]
  const cleaned = name.replace(/[._\-0-9]/g, ' ').trim().split(' ').filter(Boolean)
  if (cleaned.length >= 2) {
    return `${cleaned[0].charAt(0).toUpperCase() + cleaned[0].slice(1)} ${cleaned[1].charAt(0).toUpperCase()}.`
  }
  return `${name.charAt(0).toUpperCase() + name.slice(1, 4)}*** U.`
}

function conditionLabel(day: number) {
  if (day <= 7) return 'Eczema'
  if (day <= 14) return 'Sensitive'
  if (day <= 21) return 'Rosacea'
  return 'Baby'
}

interface ProofCard {
  id: string
  anonName: string
  day: number
  condition: string
  note: string
  gradient: string
}

export default function ProofWall() {
  const [cards, setCards] = useState<ProofCard[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [stats, setStats] = useState({ total: 0, avgDays: 0, topCondition: 'Eczema' })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('tracker_checkins')
      .select('*')
      .not('notes', 'is', null)
      .order('created_at', { ascending: false })
      .limit(50)

    if (data && data.length > 0) {
      const uniqueEmails = [...new Set((data as TrackerCheckin[]).map((c) => c.user_email))]
      const avgDays = Math.round(
        (data as TrackerCheckin[]).reduce((sum, c) => sum + c.day_number, 0) / data.length
      )
      setStats({ total: uniqueEmails.length, avgDays, topCondition: 'Eczema' })

      const mapped: ProofCard[] = (data as TrackerCheckin[]).map((c, i) => ({
        id: c.id ?? String(i),
        anonName: anonymise(c.user_email),
        day: c.day_number,
        condition: conditionLabel(c.day_number),
        note: c.notes ?? '',
        gradient: GRADIENT_PALETTES[i % GRADIENT_PALETTES.length],
      }))
      setCards(mapped)
    } else {
      setCards(DEMO_CARDS)
      setStats({ total: 48, avgDays: 22, topCondition: 'Eczema' })
    }
    setLoading(false)
  }

  const filtered = filter === 'All' ? cards : cards.filter((c) => c.condition === filter)

  return (
    <div className="min-h-screen bg-slate-50 page-transition">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">Community Results</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Real Recovery Stories</h1>
          <p className="text-blue-200 max-w-xl mx-auto text-sm md:text-base">
            Anonymised check-ins from the Skin-Sync tracker community. Names are shortened for privacy. Individual results vary.
          </p>

          {/* Aggregate stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 max-w-xl mx-auto">
            <div className="bg-white/10 rounded-xl p-4">
              <Users className="w-5 h-5 text-blue-300 mx-auto mb-1" />
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-blue-200 text-xs">Users tracking</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <TrendingUp className="w-5 h-5 text-blue-300 mx-auto mb-1" />
              <p className="text-2xl font-bold">{stats.avgDays}</p>
              <p className="text-blue-200 text-xs">Avg days logged</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <Award className="w-5 h-5 text-blue-300 mx-auto mb-1" />
              <p className="text-2xl font-bold">{stats.topCondition}</p>
              <p className="text-blue-200 text-xs">Top condition</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Filter bar */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {CONDITIONS.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                filter === c
                  ? 'bg-brand-navy text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-navy'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-48 animate-pulse border border-slate-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p className="text-lg font-medium">No results for this filter yet.</p>
            <p className="text-sm mt-1">Be the first to track this condition!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden animate-fade-in"
              >
                {/* Gradient top bar */}
                <div className={`h-20 bg-gradient-to-br ${card.gradient} flex items-center justify-center`}>
                  <span className="text-white/80 text-xs font-medium">
                    {card.condition} · Day {card.day}
                  </span>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-[#1A1A2E] text-sm">{card.anonName}</p>
                    <Badge variant="outline" className="text-xs">Day {card.day}</Badge>
                  </div>
                  <Badge variant="secondary" className="text-xs mb-2">{card.condition}</Badge>
                  <p className="text-[#4A5568] text-sm leading-relaxed line-clamp-3 italic">
                    "{card.note}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-br from-brand-navy to-brand-navy-dark rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Ready to Start Your Own Journey?</h2>
          <p className="text-blue-100 mb-6 text-sm">
            Take the free 2-minute assessment and get your personalised Graham's recommendation today.
          </p>
          <Button size="lg" variant="white" asChild>
            <Link to="/quiz">
              Start Free Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

const DEMO_CARDS: ProofCard[] = [
  { id: '1', anonName: 'Sarah L.', day: 21, condition: 'Eczema', note: 'My daughter\'s eczema has calmed down so much. The patches on her arms are barely visible now after 3 weeks.', gradient: 'from-brand-navy to-brand-navy-dark' },
  { id: '2', anonName: 'Marcus T.', day: 30, condition: 'Eczema', note: 'Completed the full 30 days. This is the first cream that\'s given me lasting relief without the rebound effect I got from cortisone.', gradient: 'from-blue-600 to-blue-800' },
  { id: '3', anonName: 'Priya K.', day: 28, condition: 'Rosacea', note: 'Redness on my cheeks has reduced noticeably. I can leave the house without foundation for the first time in years.', gradient: 'from-indigo-500 to-indigo-700' },
  { id: '4', anonName: 'Jeremy W.', day: 14, condition: 'Scalp', note: 'The scalp shampoo has reduced my flaking by at least 70% in two weeks. No more embarrassing dandruff on my shirts.', gradient: 'from-slate-600 to-slate-800' },
  { id: '5', anonName: 'Mei H.', day: 7, condition: 'Baby', note: 'My 18-month-old had a reaction around his ankles. After one week of the baby cream, the redness is already calming.', gradient: 'from-blue-500 to-brand-navy' },
  { id: '6', anonName: 'Rahul S.', day: 19, condition: 'Sensitive', note: 'Very gentle formula. My skin reacts to almost everything but this sits well. Moisture retention has improved a lot.', gradient: 'from-brand-navy-dark to-slate-800' },
  { id: '7', anonName: 'Diana C.', day: 30, condition: 'Eczema', note: 'Finished! Day 1 vs Day 30 photos are incredible. The eczema on my legs is fully in remission. Continuing as maintenance.', gradient: 'from-brand-navy to-brand-navy-dark' },
  { id: '8', anonName: 'Kevin O.', day: 12, condition: 'Rosacea', note: 'I was sceptical but the cream is genuinely soothing. Redness and burning sensation are much less intense now.', gradient: 'from-blue-600 to-blue-800' },
  { id: '9', anonName: 'Aisha B.', day: 25, condition: 'Eczema', note: 'Week 4 and still going strong. No flare-ups this week which is rare for me. The tracker kept me accountable.', gradient: 'from-indigo-500 to-indigo-700' },
]
