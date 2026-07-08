import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ddlbjdrjbdffaoynsytj.supabase.co'
const supabaseAnonKey = 'sb_publishable_9FySh2OsNXuw2O9v_Et7iw_IKakSgFF'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface TrackerUser {
  id?: string
  email: string
  product_recommended?: string
  quiz_answers?: Record<string, string>
  created_at?: string
}

export interface SmartLoopReturn {
  id?: string
  returned_at: string
  created_at?: string
}

export interface TrackerCheckin {
  id?: string
  user_email: string
  day_number: number
  notes?: string
  photo_url?: string
  created_at?: string
}
