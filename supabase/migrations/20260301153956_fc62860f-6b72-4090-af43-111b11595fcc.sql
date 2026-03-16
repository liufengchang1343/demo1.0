
CREATE TABLE public.bird_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  location_name TEXT NOT NULL,
  bird_size TEXT NOT NULL CHECK (bird_size IN ('小型', '中型', '大型')),
  density TEXT NOT NULL CHECK (density IN ('偶尔出没', '少量', '较多', '密集')),
  space_type TEXT NOT NULL CHECK (space_type IN ('露天', '半室内', '室内')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- This is a public tool for everyone, no auth needed
ALTER TABLE public.bird_reports ENABLE ROW LEVEL SECURITY;

-- Anyone can read reports
CREATE POLICY "Anyone can read reports"
  ON public.bird_reports FOR SELECT
  USING (true);

-- Anyone can insert reports (anonymous community tool)
CREATE POLICY "Anyone can insert reports"
  ON public.bird_reports FOR INSERT
  WITH CHECK (true);
