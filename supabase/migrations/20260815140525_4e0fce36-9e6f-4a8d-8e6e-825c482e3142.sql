ALTER TABLE public.waitlist_submissions
  ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE UNIQUE INDEX IF NOT EXISTS waitlist_submissions_user_id_key
  ON public.waitlist_submissions (user_id);

DROP POLICY IF EXISTS "Anyone can join the waitlist" ON public.waitlist_submissions;

CREATE POLICY "Users can join the waitlist once"
  ON public.waitlist_submissions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own waitlist entry"
  ON public.waitlist_submissions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

GRANT SELECT, INSERT ON public.waitlist_submissions TO authenticated;
GRANT ALL ON public.waitlist_submissions TO service_role;