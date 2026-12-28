CREATE TABLE IF NOT EXISTS public.am_crm_cache (
  cache_key TEXT PRIMARY KEY,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.am_crm_cache ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.am_crm_cache TO authenticated, service_role;

CREATE POLICY "am_crm_cache_admin_select"
  ON public.am_crm_cache
  FOR SELECT
  TO authenticated
  USING ((select public.am_is_authorized_admin()));

CREATE POLICY "am_crm_cache_admin_insert"
  ON public.am_crm_cache
  FOR INSERT
  TO authenticated
  WITH CHECK ((select public.am_is_authorized_admin()));

CREATE POLICY "am_crm_cache_admin_update"
  ON public.am_crm_cache
  FOR UPDATE
  TO authenticated
  USING ((select public.am_is_authorized_admin()))
  WITH CHECK ((select public.am_is_authorized_admin()));
