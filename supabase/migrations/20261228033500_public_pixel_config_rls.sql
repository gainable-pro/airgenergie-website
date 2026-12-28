GRANT SELECT ON TABLE public.am_crm_cache TO anon;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'am_crm_cache'
      AND policyname = 'am_crm_cache_public_pixel_select'
  ) THEN
    CREATE POLICY am_crm_cache_public_pixel_select
      ON public.am_crm_cache
      FOR SELECT
      TO anon, authenticated
      USING (cache_key = 'public_pixel_config');
  END IF;
END
$$;

INSERT INTO public.am_crm_cache (cache_key, payload, updated_at)
SELECT
  'public_pixel_config',
  jsonb_build_object(
    'gtmId', COALESCE(s.gtm_container_id, ''),
    'ga4Id', COALESCE(s.ga4_measurement_id, ''),
    'googleAdsTagId', '',
    'googleAdsDevisLabel', '',
    'metaPixelId', ''
  ),
  now()
FROM public.am_settings s
WHERE s.id = 1
ON CONFLICT (cache_key) DO NOTHING;
