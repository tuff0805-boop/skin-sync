import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import {
  Camera, CheckCircle2, Circle, ArrowRight, Flame, Trophy, Calendar, Upload, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { supabase, type TrackerCheckin } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const PHOTO_DAYS = [1, 15, 30]

const weekMessages: Record<number, { title: string; message: string }> = {
  1: { title: 'Week 1 — Foundation', message: 'Building the habit. Apply twice daily and keep your skin gently moisturised. Expect mild changes — the barrier is beginning to repair.' },
  2: { title: 'Week 2 — Early Response', message: 'You may notice reduced itch intensity and less visible redness. Stay consistent even on good days.' },
  3: { title: 'Week 3 — Visible Progress', message: 'The inflammation cycle is weakening. Most users report meaningful improvement by Day 21. Keep going.' },
  4: { title: 'Week 4 — Consolidation', message: 'Your skin barrier is significantly stronger. Maintain daily application to lock in your results and prevent relapse.' },
}

function getWeek(day: number) {
  return Math.ceil(day / 7)
}

function getMotivationalMessage(day: number) {
  if (day === 0) return "Welcome! Day 1 starts your skin transformation journey."
  if (day <= 7) return `Day ${day} of 30 — Building your foundation. Stay consistent!`
  if (day <= 14) return `Day ${day} of 30 — Early signs of improvement ahead. Keep it up!`
  if (day <= 21) return `Day ${day} of 30 — You're over halfway. Visible results are building.`
  if (day <= 29) return `Day ${day} of 30 — Final push. Your commitment is paying off!`
  return "Day 30 — You did it! Time to see your full transformation."
}

export default function Tracker() {
  const location = useLocation()
  const prefillEmail = (location.state as { email?: string })?.email ?? ''

  const [email, setEmail] = useState(prefillEmail)
  const [inputEmail, setInputEmail] = useState(prefillEmail)
  const [checkins, setCheckins] = useState<Record<number, TrackerCheckin>>({})
  const [loading, setLoading] = useState(false)
  const [activeDay, setActiveDay] = useState<number | null>(null)
  const [noteText, setNoteText] = useState('')
  const [saving, setSaving] = useState(false)
  const [photoUploading, setPhotoUploading] = useState(false)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const completedDays = Object.keys(checkins).length
  const progressPct = Math.round((completedDays / 30) * 100)
  const currentWeek = activeDay ? getWeek(activeDay) : 1

  useEffect(() => {
    if (prefillEmail) {
      loadCheckins(prefillEmail)
    }
  }, [prefillEmail])

  const loadCheckins = async (userEmail: string) => {
    setLoading(true)
    const { data } = await supabase
      .from('tracker_checkins')
      .select('*')
      .eq('user_email', userEmail)
    if (data) {
      const map: Record<number, TrackerCheckin> = {}
      data.forEach((c: TrackerCheckin) => { map[c.day_number] = c })
      setCheckins(map)
    }
    setLoading(false)
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmail(inputEmail)
    await loadCheckins(inputEmail)
  }

  const openDay = (day: number) => {
    setActiveDay(day)
    setNoteText(checkins[day]?.notes ?? '')
    setPhotoPreview(checkins[day]?.photo_url ?? null)
    setPhotoFile(null)
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    if (!activeDay || !email) return
    setSaving(true)

    let photoUrl: string | null = checkins[activeDay]?.photo_url ?? null

    if (photoFile) {
      setPhotoUploading(true)
      const ext = photoFile.name.split('.').pop()
      const path = `${email}/${activeDay}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('tracker-photos')
        .upload(path, photoFile, { upsert: true })
      if (!uploadError) {
        const { data: urlData } = supabase.storage.from('tracker-photos').getPublicUrl(path)
        photoUrl = urlData.publicUrl
      }
      setPhotoUploading(false)
    }

    const record: TrackerCheckin = {
      user_email: email,
      day_number: activeDay,
      notes: noteText,
      photo_url: photoUrl ?? undefined,
    }

    await supabase.from('tracker_checkins').upsert(record, {
      onConflict: 'user_email,day_number',
    })

    setCheckins((prev) => ({ ...prev, [activeDay]: record }))
    setSaving(false)
    setActiveDay(null)
  }

  if (!email) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 page-transition">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 max-w-md w-full text-center">
          <div className="w-14 h-14 bg-brand-light rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-7 h-7 text-brand-navy" />
          </div>
          <h1 className="text-2xl font-bold text-[#1A1A2E] mb-2">30-Day Recovery Tracker</h1>
          <p className="text-[#4A5568] text-sm mb-6">
            Enter your email to access your personal skin recovery dashboard. If you haven't started, take the assessment first.
          </p>
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            <Input
              type="email"
              placeholder="your@email.com"
              value={inputEmail}
              onChange={(e) => setInputEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Loading your tracker…' : 'Access My Tracker'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-slate-400 mt-4">
            No account? <Link to="/quiz" className="text-brand-navy hover:underline">Take the free assessment first →</Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 page-transition">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-blue-200 text-sm mb-1">Recovery Tracker</p>
              <h1 className="text-2xl md:text-3xl font-bold">Your 30-Day Journey</h1>
              <p className="text-blue-200 text-sm mt-1">{email}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{progressPct}%</p>
              <p className="text-blue-200 text-xs">complete</p>
            </div>
          </div>
          <Progress value={progressPct} className="h-3 bg-white/20 [&>div]:bg-white" />
          <div className="flex items-center justify-between mt-2">
            <span className="text-blue-200 text-xs">{completedDays} days logged</span>
            <span className="text-blue-200 text-xs">{30 - completedDays} remaining</span>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <Flame className="w-5 h-5 text-orange-300 mx-auto mb-1" />
              <p className="font-bold text-lg">{completedDays}</p>
              <p className="text-blue-200 text-xs">Days logged</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <CheckCircle2 className="w-5 h-5 text-green-300 mx-auto mb-1" />
              <p className="font-bold text-lg">Week {currentWeek}</p>
              <p className="text-blue-200 text-xs">Current phase</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <Trophy className="w-5 h-5 text-amber-300 mx-auto mb-1" />
              <p className="font-bold text-lg">{30 - completedDays}</p>
              <p className="text-blue-200 text-xs">Days to go</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Motivational message */}
        <div className="bg-white rounded-2xl p-4 border border-brand-navy/10 shadow-sm">
          <p className="text-brand-navy font-medium text-sm">{getMotivationalMessage(completedDays)}</p>
        </div>

        {/* Week sections */}
        {[1, 2, 3, 4].map((week) => {
          const weekInfo = weekMessages[week]
          const days = Array.from({ length: 7 }, (_, i) => (week - 1) * 7 + i + 1)
          return (
            <div key={week} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-50 bg-brand-light/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-brand-navy text-sm">{weekInfo.title}</h3>
                    <p className="text-xs text-[#4A5568] mt-0.5 max-w-md">{weekInfo.message}</p>
                  </div>
                  <Badge variant={days.some((d) => checkins[d]) ? 'default' : 'secondary'} className="text-xs ml-2 shrink-0">
                    {days.filter((d) => checkins[d]).length}/{days.length}
                  </Badge>
                </div>
              </div>
              <div className="p-4 grid grid-cols-7 gap-2">
                {days.map((day) => {
                  const done = !!checkins[day]
                  const isPhoto = PHOTO_DAYS.includes(day)
                  return (
                    <button
                      key={day}
                      onClick={() => openDay(day)}
                      className={cn(
                        'relative aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-medium transition-all hover:scale-105 active:scale-95 border-2',
                        done
                          ? 'bg-brand-navy text-white border-brand-navy shadow-sm'
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-brand-navy hover:bg-brand-light'
                      )}
                    >
                      <span>{day}</span>
                      {isPhoto && (
                        <Camera className={cn('w-3 h-3 mt-0.5', done ? 'text-blue-200' : 'text-brand-navy/50')} />
                      )}
                      {done && !isPhoto && (
                        <CheckCircle2 className="w-3 h-3 text-blue-200 mt-0.5" />
                      )}
                      {!done && !isPhoto && (
                        <Circle className="w-3 h-3 text-slate-300 mt-0.5" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}

        {/* Timeline */}
        {completedDays > 0 && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-[#1A1A2E] mb-4">Your Skin Journey Timeline</h3>
            <div className="space-y-3">
              {Object.entries(checkins)
                .sort(([a], [b]) => Number(b) - Number(a))
                .slice(0, 5)
                .map(([dayStr, checkin]) => (
                  <div key={dayStr} className="flex gap-3 items-start">
                    <div className="w-8 h-8 bg-brand-light rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brand-navy">{dayStr}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#4A5568]">Day {dayStr}</p>
                      {checkin.notes && (
                        <p className="text-sm text-[#1A1A2E] mt-0.5 truncate">"{checkin.notes}"</p>
                      )}
                      {checkin.photo_url && (
                        <Badge variant="outline" className="mt-1 text-xs">📸 Photo logged</Badge>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Day check-in modal */}
      {activeDay !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl animate-scale-in">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-[#1A1A2E]">Day {activeDay} Check-In</h3>
                <p className="text-xs text-[#4A5568] mt-0.5">
                  {PHOTO_DAYS.includes(activeDay) ? 'Photo upload available today 📸' : 'Log how your skin feels today'}
                </p>
              </div>
              <button onClick={() => setActiveDay(null)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">How is your skin today?</label>
                <textarea
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-[#1A1A2E] resize-none focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent"
                  rows={3}
                  placeholder="e.g. Less itchy than yesterday. Redness has calmed. Continuing twice daily application."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
              </div>

              {PHOTO_DAYS.includes(activeDay) && (
                <div>
                  <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">
                    Progress Photo (Day {activeDay})
                  </label>
                  {photoPreview ? (
                    <div className="relative">
                      <img src={photoPreview} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                      <button
                        onClick={() => { setPhotoPreview(null); setPhotoFile(null) }}
                        className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm"
                      >
                        <X className="w-3 h-3 text-slate-600" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="w-full h-24 border-2 border-dashed border-brand-navy/30 rounded-xl flex flex-col items-center justify-center text-brand-navy hover:bg-brand-light transition-colors"
                    >
                      <Upload className="w-5 h-5 mb-1" />
                      <span className="text-xs">Tap to upload photo</span>
                    </button>
                  )}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </div>
              )}

              <Button
                className="w-full"
                onClick={handleSave}
                disabled={saving || photoUploading || !noteText.trim()}
              >
                {saving || photoUploading ? 'Saving…' : 'Save Check-In'}
                <CheckCircle2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
