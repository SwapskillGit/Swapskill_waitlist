GRANT INSERT ON public.waitlist_submissions TO anon;
CREATE POLICY "Anyone can join the waitlist" ON public.waitlist_submissions FOR INSERT TO anon WITH CHECK (user_id IS NULL);