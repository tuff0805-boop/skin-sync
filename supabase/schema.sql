-- Skin-Sync Supabase Schema
-- Graham's Natural Alternatives | StarHealth Singapore

CREATE TABLE tracker_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  product_recommended TEXT,
  quiz_answers JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tracker_checkins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_email TEXT NOT NULL,
  day_number INTEGER NOT NULL,
  notes TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE tracker_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracker_checkins ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert tracker_users" ON tracker_users FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select tracker_users" ON tracker_users FOR SELECT USING (true);
CREATE POLICY "Public insert checkins" ON tracker_checkins FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select checkins" ON tracker_checkins FOR SELECT USING (true);

-- Storage bucket for tracker photos (run via Supabase dashboard or CLI)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('tracker-photos', 'tracker-photos', true);

-- Smart-Loop recycling return log (Glasshouse Station)
CREATE TABLE smart_loop_returns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  returned_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE smart_loop_returns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert smart_loop_returns" ON smart_loop_returns FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select smart_loop_returns" ON smart_loop_returns FOR SELECT USING (true);

-- AI Recovery Guidance records
CREATE TABLE IF NOT EXISTS guidance_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_email TEXT,
  product TEXT,
  week_number INTEGER,
  condition_assessment TEXT,
  usage_recommendation TEXT,
  refill_days INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE guidance_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert guidance" ON guidance_records FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select guidance" ON guidance_records FOR SELECT USING (true);

-- Sampling booth sign-ups (booth mode on /quiz?mode=booth)
CREATE TABLE IF NOT EXISTS booth_signups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email_or_contact TEXT,
  product_recommended TEXT NOT NULL,
  consent_given BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE booth_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert booth_signups" ON booth_signups FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select booth_signups" ON booth_signups FOR SELECT USING (true);
