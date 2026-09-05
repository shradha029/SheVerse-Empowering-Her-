CREATE TABLE public.incident_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  location_text TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  city TEXT,
  state TEXT,
  input_mode TEXT NOT NULL DEFAULT 'text',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.incident_reports TO anon;
GRANT SELECT, INSERT ON public.incident_reports TO authenticated;
GRANT ALL ON public.incident_reports TO service_role;

ALTER TABLE public.incident_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an anonymous report"
  ON public.incident_reports FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(description) BETWEEN 3 AND 4000 AND input_mode IN ('text','voice'));

CREATE POLICY "Anyone can read community reports"
  ON public.incident_reports FOR SELECT TO anon, authenticated
  USING (true);

CREATE INDEX incident_reports_created_at_idx ON public.incident_reports (created_at DESC);