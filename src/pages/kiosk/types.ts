export type KioskScreen = 'attract' | 'scan' | 'quiz' | 'result' | 'thankyou'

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
