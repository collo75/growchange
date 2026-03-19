CREATE TABLE public.inquiries (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  message     TEXT NOT NULL,
  source      TEXT NOT NULL DEFAULT 'contact_form'
              CHECK (source IN ('contact_form', 'assessment_inquiry')),
  status      TEXT NOT NULL DEFAULT 'new'
              CHECK (status IN ('new', 'responded', 'converted', 'closed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Anonymous users: insert only (contact form)
CREATE POLICY "public_insert_only" ON public.inquiries
  FOR INSERT TO anon WITH CHECK (true);

-- Authenticated practitioner: full access (used by Phase 2 dashboard)
CREATE POLICY "authenticated_full_access" ON public.inquiries
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Explicit grants required in newer Supabase projects
GRANT ALL ON public.inquiries TO service_role;
GRANT INSERT ON public.inquiries TO anon;
