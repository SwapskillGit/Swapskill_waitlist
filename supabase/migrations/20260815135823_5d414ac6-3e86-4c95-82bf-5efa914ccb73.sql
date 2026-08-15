CREATE TYPE public.waitlist_role AS ENUM ('student','startup','mentor','institution','company');

CREATE TABLE public.waitlist_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  role public.waitlist_role NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  state TEXT NOT NULL,
  city TEXT NOT NULL,
  early_join_interest SMALLINT NOT NULL DEFAULT 3 CHECK (early_join_interest BETWEEN 1 AND 5),
  additional_notes TEXT,
  role_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX waitlist_submissions_created_at_idx ON public.waitlist_submissions (created_at DESC);
CREATE UNIQUE INDEX waitlist_submissions_email_role_idx ON public.waitlist_submissions (lower(email), role);

GRANT INSERT ON public.waitlist_submissions TO anon;
GRANT INSERT ON public.waitlist_submissions TO authenticated;
GRANT ALL ON public.waitlist_submissions TO service_role;

ALTER TABLE public.waitlist_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join the waitlist"
  ON public.waitlist_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_waitlist_submissions_updated_at
BEFORE UPDATE ON public.waitlist_submissions
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();