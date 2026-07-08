export type KioskFlow = 'home' | 'assessment' | 'return'

export type AssessmentScreen = 'scan' | 'quiz' | 'result' | 'thankyou'
export type ReturnScreen = 'scan' | 'verify' | 'drop' | 'reward'

export type KioskScreen =
  | { flow: 'home' }
  | { flow: 'assessment'; screen: AssessmentScreen }
  | { flow: 'return'; screen: ReturnScreen }

export interface QuizAnswers {
  area?: string
  symptom?: string
  who?: string
  steroid?: string
  severity?: string
}

export interface KioskProduct {
  name: string
  price: string
  tagline: string
  reason: string
  highlights: string[]
}

export const NAVY = '#1B3A6B'
export const NAVY_DARK = '#152D54'
export const GREEN = '#16A34A'
export const GREEN_DARK = '#15803D'
export const RED_ACCENT = '#C8102E'
