-- ============================================================================
-- AIRGENERGIE ACQUISITION MANAGER — SCHÉMA ADDITIF SÉCURISÉ (POSTGRES 17)
-- 100% non-destructif : aucune table ni politique publique existante supprimée.
-- RLS activé sur 100% des tables avec InitPlan (SELECT auth.jwt()) et app_metadata.
-- ============================================================================

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS private.am_server_auth (
  secret_sha256 TEXT PRIMARY KEY,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Fonction utilitaire pure d'autorisation Admin (InitPlan-friendly, search_path figé)
CREATE OR REPLACE FUNCTION public.am_is_authorized_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT
    COALESCE((SELECT (auth.jwt() -> 'app_metadata' ->> 'role')), '') = 'admin'
    AND lower(COALESCE((SELECT (auth.jwt() ->> 'email')), '')) = 'gmaroann@gmail.com';
$$;

-- Fonction utilitaire trigger updated_at sécurisée (search_path figé)
CREATE OR REPLACE FUNCTION public.am_touch_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. Paramètres globaux & Garde-fous budgétaires
CREATE TABLE IF NOT EXISTS public.am_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  ai_governance_level INTEGER NOT NULL DEFAULT 2 CHECK (ai_governance_level IN (1, 2, 3)),
  automations_enabled BOOLEAN NOT NULL DEFAULT false,
  ads_kill_switch BOOLEAN NOT NULL DEFAULT false,
  ads_global_budget_cap_eur NUMERIC(10,2) NOT NULL DEFAULT 2000.00,
  ads_monthly_budget_cap_eur NUMERIC(10,2) NOT NULL DEFAULT 500.00,
  ads_daily_budget_cap_eur NUMERIC(10,2) NOT NULL DEFAULT 25.00,
  default_hourly_labor_cost_eur NUMERIC(10,2) NOT NULL DEFAULT 45.00,
  default_fuel_cost_per_km_eur NUMERIC(10,2) NOT NULL DEFAULT 0.32,
  base_city TEXT NOT NULL DEFAULT 'Miramas',
  base_postal_code TEXT NOT NULL DEFAULT '13140',
  gtm_container_id TEXT,
  ga4_measurement_id TEXT,
  google_ads_customer_id TEXT,
  google_ads_conversion_action_id TEXT,
  gbp_location_id TEXT,
  gbp_booking_utm_url TEXT NOT NULL DEFAULT 'https://www.airgenergie.fr/reservation-en-ligne?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.am_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 2. Objectifs commerciaux mensuels (Janvier - Avril 2027 = 4 x 5 000 € = 20 000 €)
CREATE TABLE IF NOT EXISTS public.am_monthly_goals (
  month_key TEXT PRIMARY KEY CHECK (month_key ~ '^\d{4}-\d{2}$'),
  label TEXT NOT NULL,
  revenue_target_ttc NUMERIC(10,2) NOT NULL DEFAULT 5000.00,
  ad_budget_allocated_eur NUMERIC(10,2) NOT NULL DEFAULT 500.00,
  target_roas NUMERIC(6,2) NOT NULL DEFAULT 10.00,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Profils de coûts réels par prestation (liés dynamiquement à STRIPE_CATALOG)
CREATE TABLE IF NOT EXISTS public.am_service_costs (
  service_id TEXT PRIMARY KEY,
  catalog_name TEXT NOT NULL,
  category TEXT NOT NULL,
  catalog_price_ttc NUMERIC(10,2) NOT NULL DEFAULT 0,
  tva_rate NUMERIC(5,2) NOT NULL DEFAULT 20.00,
  default_duration_mins INTEGER NOT NULL DEFAULT 45,
  default_travel_mins INTEGER NOT NULL DEFAULT 30,
  hourly_labor_cost_eur NUMERIC(10,2) NOT NULL DEFAULT 45.00,
  consumables_cost_eur NUMERIC(10,2) NOT NULL DEFAULT 8.00,
  other_charges_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  target_net_margin_pct NUMERIC(5,2) NOT NULL DEFAULT 50.00,
  seasonality_jan_apr_score INTEGER NOT NULL DEFAULT 3 CHECK (seasonality_jan_apr_score BETWEEN 1 AND 5),
  is_ads_priority BOOLEAN NOT NULL DEFAULT true,
  landing_path TEXT NOT NULL DEFAULT '/reservation-en-ligne',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Base Clients enrichie (CRM & LTV)
CREATE TABLE IF NOT EXISTS public.am_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT,
  phone_normalized TEXT,
  phone_display TEXT,
  full_name TEXT NOT NULL,
  street_address TEXT,
  postal_code TEXT,
  city TEXT,
  distance_km_from_miramas NUMERIC(6,1) NOT NULL DEFAULT 10.0,
  stripe_customer_id TEXT,
  progbat_third_id TEXT,
  first_acquisition_channel TEXT NOT NULL DEFAULT 'direct',
  total_bookings_count INTEGER NOT NULL DEFAULT 0,
  paid_bookings_count INTEGER NOT NULL DEFAULT 0,
  ltv_gross_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  ltv_net_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  first_booking_at TIMESTAMPTZ,
  last_booking_at TIMESTAMPTZ,
  unsubscribe_token UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  marketing_opt_out BOOLEAN NOT NULL DEFAULT false,
  marketing_opt_out_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_customers_email ON public.am_customers (lower(email));
CREATE INDEX IF NOT EXISTS idx_am_customers_phone ON public.am_customers (phone_normalized);
CREATE INDEX IF NOT EXISTS idx_am_customers_city ON public.am_customers (city);

-- 5. Équipements entretenus & Fidélisation (Décret 2020-912 & entretien annuel)
CREATE TABLE IF NOT EXISTS public.am_customer_equipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES public.am_customers(id) ON DELETE CASCADE,
  equipment_type TEXT NOT NULL,
  equipment_label TEXT NOT NULL,
  brand TEXT,
  units_count INTEGER NOT NULL DEFAULT 1,
  recommended_service_id TEXT NOT NULL,
  last_service_date DATE,
  next_recommended_date DATE,
  legal_deadline_date DATE,
  last_reminder_sent_at TIMESTAMPTZ,
  reminder_status TEXT NOT NULL DEFAULT 'scheduled',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_equipments_customer_id ON public.am_customer_equipments (customer_id);
CREATE INDEX IF NOT EXISTS idx_am_equipments_next_date ON public.am_customer_equipments (next_recommended_date);

-- 6. Réservations unifiées & Attribution multi-sources
CREATE TABLE IF NOT EXISTS public.am_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT UNIQUE,
  customer_id UUID REFERENCES public.am_customers(id) ON DELETE SET NULL,
  lead_id BIGINT,
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  composition TEXT,
  is_vrv BOOLEAN NOT NULL DEFAULT false,
  unit_counts JSONB,
  duration_mins INTEGER NOT NULL DEFAULT 45,
  travel_mins INTEGER NOT NULL DEFAULT 30,
  distance_km NUMERIC(6,1) NOT NULL DEFAULT 10.0,
  scheduled_date DATE,
  time_slot TEXT,
  slot_start_time TEXT,
  client_name TEXT NOT NULL,
  client_email TEXT,
  client_phone TEXT,
  client_address TEXT,
  client_postal_code TEXT,
  client_city TEXT,
  client_notes TEXT,
  amount_quoted_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_paid_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_ht NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  tva_rate NUMERIC(5,2) NOT NULL DEFAULT 20.00,
  amount_refunded_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  stripe_fee_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_net_collected_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  payment_status TEXT NOT NULL DEFAULT 'checkout_started',
  intervention_status TEXT NOT NULL DEFAULT 'pending_payment',
  funnel_step INTEGER NOT NULL DEFAULT 5,
  acquisition_channel TEXT NOT NULL DEFAULT 'direct',
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  utm_content TEXT,
  gclid TEXT,
  gbraid TEXT,
  wbraid TEXT,
  landing_page TEXT,
  referrer TEXT,
  consent_ads_granted BOOLEAN NOT NULL DEFAULT false,
  google_calendar_event_id TEXT,
  progbat_invoice_id TEXT,
  invoice_pdf_url TEXT,
  hosted_invoice_url TEXT,
  ads_conversion_sent_at TIMESTAMPTZ,
  ads_conversion_tx_id TEXT,
  booked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_bookings_customer_id ON public.am_bookings (customer_id);
CREATE INDEX IF NOT EXISTS idx_am_bookings_scheduled_date ON public.am_bookings (scheduled_date);
CREATE INDEX IF NOT EXISTS idx_am_bookings_booked_at ON public.am_bookings (booked_at DESC);
CREATE INDEX IF NOT EXISTS idx_am_bookings_payment_status ON public.am_bookings (payment_status);
CREATE INDEX IF NOT EXISTS idx_am_bookings_service_id ON public.am_bookings (service_id);
CREATE INDEX IF NOT EXISTS idx_am_bookings_channel ON public.am_bookings (acquisition_channel);

-- 7. Paiements Stripe & Réconciliation au centime
CREATE TABLE IF NOT EXISTS public.am_stripe_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT UNIQUE NOT NULL,
  stripe_payment_intent_id TEXT,
  stripe_charge_id TEXT,
  stripe_invoice_id TEXT,
  booking_id UUID REFERENCES public.am_bookings(id) ON DELETE SET NULL,
  customer_id UUID REFERENCES public.am_customers(id) ON DELETE SET NULL,
  service_id TEXT,
  service_name TEXT,
  amount_gross_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_ht NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_refunded_ttc NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  stripe_fee_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  amount_net_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  currency TEXT NOT NULL DEFAULT 'eur',
  status TEXT NOT NULL,
  failure_reason TEXT,
  invoice_pdf_url TEXT,
  hosted_invoice_url TEXT,
  paid_at TIMESTAMPTZ,
  refunded_at TIMESTAMPTZ,
  stripe_created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  raw_metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_payments_booking_id ON public.am_stripe_payments (booking_id);
CREATE INDEX IF NOT EXISTS idx_am_payments_customer_id ON public.am_stripe_payments (customer_id);
CREATE INDEX IF NOT EXISTS idx_am_payments_created ON public.am_stripe_payments (stripe_created_at DESC);

-- 8. Idempotence Webhooks Stripe
CREATE TABLE IF NOT EXISTS public.am_stripe_webhook_events (
  stripe_event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  stripe_session_id TEXT,
  status TEXT NOT NULL DEFAULT 'processed',
  details JSONB,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Verrous temporaires de créneaux (15 min pendant paiement Stripe)
CREATE TABLE IF NOT EXISTS public.am_slot_holds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hold_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  stripe_session_id TEXT UNIQUE,
  duration_mins INTEGER NOT NULL DEFAULT 45,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_slot_holds_lookup ON public.am_slot_holds (hold_date, expires_at);

-- 10. Événements du parcours client (9 étapes d'attribution)
CREATE TABLE IF NOT EXISTS public.am_funnel_events (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  step_number INTEGER NOT NULL CHECK (step_number BETWEEN 1 AND 9),
  step_name TEXT NOT NULL,
  service_id TEXT,
  page_path TEXT,
  acquisition_channel TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_term TEXT,
  gclid TEXT,
  gbraid TEXT,
  wbraid TEXT,
  device_type TEXT,
  consent_granted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_funnel_created ON public.am_funnel_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_am_funnel_step ON public.am_funnel_events (step_number, service_id);

-- 11. Étude de marché & Keyword Planner / Search Console (Réel vs Estimé)
CREATE TABLE IF NOT EXISTS public.am_market_keywords (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT NOT NULL,
  keyword TEXT NOT NULL,
  geo_zone TEXT NOT NULL DEFAULT 'Bouches-du-Rhône (13)',
  data_source TEXT NOT NULL CHECK (data_source IN ('google_keyword_planner', 'google_search_console_real', 'local_cvc_13_estimate')),
  is_estimated BOOLEAN NOT NULL DEFAULT true,
  avg_monthly_searches INTEGER,
  jan_searches INTEGER,
  feb_searches INTEGER,
  mar_searches INTEGER,
  apr_searches INTEGER,
  cpc_low_eur NUMERIC(8,2),
  cpc_high_eur NUMERIC(8,2),
  competition_level TEXT,
  gsc_real_impressions INTEGER,
  gsc_real_clicks INTEGER,
  gsc_real_position NUMERIC(5,2),
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (keyword, geo_zone, data_source)
);

-- 12. Métriques quotidiennes Google Ads & Propositions de campagnes (PAUSED obligatoire)
CREATE TABLE IF NOT EXISTS public.am_ads_metrics_daily (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_date DATE NOT NULL,
  campaign_id TEXT NOT NULL,
  campaign_name TEXT NOT NULL,
  service_id TEXT,
  campaign_status TEXT NOT NULL DEFAULT 'PAUSED',
  impressions INTEGER NOT NULL DEFAULT 0,
  clicks INTEGER NOT NULL DEFAULT 0,
  cost_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  conversions NUMERIC(8,2) NOT NULL DEFAULT 0.00,
  conversion_value_eur NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  device TEXT NOT NULL DEFAULT 'ALL',
  is_real_api_data BOOLEAN NOT NULL DEFAULT true,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (metric_date, campaign_id, device)
);

CREATE TABLE IF NOT EXISTS public.am_ads_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_name TEXT NOT NULL,
  service_id TEXT NOT NULL,
  target_url TEXT NOT NULL,
  geo_cities TEXT[] NOT NULL,
  geo_radius_km INTEGER NOT NULL DEFAULT 50,
  daily_budget_eur NUMERIC(8,2) NOT NULL,
  monthly_budget_cap_eur NUMERIC(10,2) NOT NULL,
  bidding_strategy TEXT NOT NULL DEFAULT 'MAXIMIZE_CLICKS_WITH_CPC_CAP',
  max_cpc_eur NUMERIC(6,2) NOT NULL DEFAULT 2.50,
  ad_groups_json JSONB NOT NULL,
  rsa_ads_json JSONB NOT NULL,
  keywords_json JSONB NOT NULL,
  negative_keywords TEXT[] NOT NULL,
  ad_schedule_json JSONB,
  google_ads_campaign_id TEXT,
  api_status TEXT NOT NULL DEFAULT 'PENDING_MANUAL_VALIDATION' CHECK (
    api_status IN ('PENDING_MANUAL_VALIDATION', 'APPROVED_PAUSED_ONLY', 'PUSHED_TO_ADS_PAUSED', 'REJECTED')
  ),
  approved_by TEXT,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 13. Connexions OAuth chiffrées, Recommandations IA & Journal d'Audit
CREATE TABLE IF NOT EXISTS public.am_oauth_connections (
  provider TEXT PRIMARY KEY CHECK (provider IN ('google_ads', 'google_business_profile', 'google_search_console')),
  account_identifier TEXT,
  encrypted_refresh_token TEXT,
  scopes TEXT[],
  status TEXT NOT NULL DEFAULT 'disconnected',
  last_synced_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.am_ai_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'high',
  title TEXT NOT NULL,
  rationale TEXT NOT NULL,
  expected_impact_eur NUMERIC(10,2),
  proposed_action_json JSONB,
  governance_level INTEGER NOT NULL DEFAULT 2,
  status TEXT NOT NULL DEFAULT 'pending_approval' CHECK (status IN ('pending_approval', 'approved', 'dismissed')),
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.am_audit_logs (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action_type TEXT NOT NULL,
  target_entity TEXT NOT NULL,
  target_id TEXT,
  details JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_am_audit_created ON public.am_audit_logs (created_at DESC);

-- Triggers updated_at
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'am_settings', 'am_monthly_goals', 'am_service_costs', 'am_customers',
    'am_customer_equipments', 'am_bookings', 'am_stripe_payments',
    'am_ads_proposals', 'am_oauth_connections'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;', tbl, tbl);
    EXECUTE format('CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.am_touch_updated_at();', tbl, tbl);
  END LOOP;
END $$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) STRICT SUR 100% DES TABLES + POLICIES ADMIN
-- ============================================================================
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'am_settings', 'am_monthly_goals', 'am_service_costs', 'am_customers',
    'am_customer_equipments', 'am_bookings', 'am_stripe_payments',
    'am_stripe_webhook_events', 'am_slot_holds', 'am_funnel_events',
    'am_market_keywords', 'am_ads_metrics_daily', 'am_ads_proposals',
    'am_oauth_connections', 'am_ai_recommendations', 'am_audit_logs'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.%I TO authenticated;', tbl);
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon;', tbl);
    EXECUTE format('DROP POLICY IF EXISTS "Admin gmaroann full access on %I" ON public.%I;', tbl, tbl);
    EXECUTE format(
      'CREATE POLICY "Admin gmaroann full access on %I" ON public.%I FOR ALL TO authenticated USING ((SELECT public.am_is_authorized_admin())) WITH CHECK ((SELECT public.am_is_authorized_admin()));',
      tbl, tbl
    );
  END LOOP;
END $$;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Ajouter une policy Admin propre (sans sous-requête cassée sur auth.users !) sur leads, blog, blog_categories, blog_tags
-- SANS supprimer aucune policy publique existante !
DROP POLICY IF EXISTS "Admin app_metadata access leads" ON public.leads;
CREATE POLICY "Admin app_metadata access leads"
ON public.leads FOR ALL TO authenticated
USING ((SELECT public.am_is_authorized_admin()))
WITH CHECK ((SELECT public.am_is_authorized_admin()));

DROP POLICY IF EXISTS "Admin app_metadata access blog" ON public.blog;
CREATE POLICY "Admin app_metadata access blog"
ON public.blog FOR ALL TO authenticated
USING ((SELECT public.am_is_authorized_admin()))
WITH CHECK ((SELECT public.am_is_authorized_admin()));

DROP POLICY IF EXISTS "Admin app_metadata access blog_categories" ON public.blog_categories;
CREATE POLICY "Admin app_metadata access blog_categories"
ON public.blog_categories FOR ALL TO authenticated
USING ((SELECT public.am_is_authorized_admin()))
WITH CHECK ((SELECT public.am_is_authorized_admin()));

DROP POLICY IF EXISTS "Admin app_metadata access blog_tags" ON public.blog_tags;
CREATE POLICY "Admin app_metadata access blog_tags"
ON public.blog_tags FOR ALL TO authenticated
USING ((SELECT public.am_is_authorized_admin()))
WITH CHECK ((SELECT public.am_is_authorized_admin()));

-- ============================================================================
-- FONCTIONS SERVEUR SÉCURISÉES (WEBHOOKS / CHECKOUT / TRACKING / UNSUBSCRIBE)
-- Vérification SHA-256 du jeton serveur dans private.am_server_auth
-- ============================================================================

CREATE OR REPLACE FUNCTION private.verify_am_server_secret(p_secret TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT p_secret IS NOT NULL
    AND length(p_secret) >= 32
    AND EXISTS (
      SELECT 1 FROM private.am_server_auth
      WHERE secret_sha256 = encode(extensions.digest(p_secret::bytea, 'sha256'), 'hex')
    );
$$;

REVOKE ALL ON FUNCTION private.verify_am_server_secret(TEXT) FROM PUBLIC, anon, authenticated;

-- Désinscription 1-clic CNIL / RGPD par token UUID unique (sans exposer la table am_customers)
CREATE OR REPLACE FUNCTION public.am_public_unsubscribe(p_token UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_updated INTEGER;
BEGIN
  IF p_token IS NULL THEN
    RETURN false;
  END IF;
  UPDATE public.am_customers
  SET marketing_opt_out = true,
      marketing_opt_out_at = COALESCE(marketing_opt_out_at, now()),
      updated_at = now()
  WHERE unsubscribe_token = p_token;
  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated > 0;
END;
$$;

GRANT EXECUTE ON FUNCTION public.am_public_unsubscribe(UUID) TO anon, authenticated;

-- Enregistrement serveur d'événement funnel / slot hold / checkout / webhook Stripe
CREATE OR REPLACE FUNCTION public.am_server_ingest(p_server_secret TEXT, p_action TEXT, p_payload JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_customer_id UUID;
  v_booking_id UUID;
  v_already BOOLEAN;
BEGIN
  IF NOT private.verify_am_server_secret(p_server_secret) THEN
    RAISE EXCEPTION 'Unauthorized server ingestion secret';
  END IF;

  IF p_action = 'funnel_event' THEN
    INSERT INTO public.am_funnel_events (
      visitor_id, step_number, step_name, service_id, page_path,
      acquisition_channel, utm_source, utm_medium, utm_campaign, utm_term,
      gclid, gbraid, wbraid, device_type, consent_granted
    ) VALUES (
      COALESCE(p_payload->>'visitor_id', 'anon'),
      COALESCE((p_payload->>'step_number')::int, 1),
      COALESCE(p_payload->>'step_name', 'page_view'),
      p_payload->>'service_id',
      p_payload->>'page_path',
      COALESCE(p_payload->>'acquisition_channel', 'direct'),
      p_payload->>'utm_source',
      p_payload->>'utm_medium',
      p_payload->>'utm_campaign',
      p_payload->>'utm_term',
      p_payload->>'gclid',
      p_payload->>'gbraid',
      p_payload->>'wbraid',
      p_payload->>'device_type',
      COALESCE((p_payload->>'consent_granted')::boolean, false)
    );
    RETURN jsonb_build_object('ok', true);

  ELSIF p_action = 'check_and_hold_slot' THEN
    DELETE FROM public.am_slot_holds WHERE expires_at < now();
    IF EXISTS (
      SELECT 1 FROM public.am_slot_holds
      WHERE hold_date = (p_payload->>'hold_date')::date
        AND time_slot = (p_payload->>'time_slot')
        AND expires_at > now()
        AND COALESCE(stripe_session_id, '') <> COALESCE(p_payload->>'stripe_session_id', '__new__')
    ) THEN
      RETURN jsonb_build_object('ok', false, 'reason', 'slot_temporarily_held');
    END IF;
    INSERT INTO public.am_slot_holds (hold_date, time_slot, stripe_session_id, duration_mins, expires_at)
    VALUES (
      (p_payload->>'hold_date')::date,
      p_payload->>'time_slot',
      p_payload->>'stripe_session_id',
      COALESCE((p_payload->>'duration_mins')::int, 45),
      now() + interval '15 minutes'
    )
    ON CONFLICT (stripe_session_id) DO UPDATE
      SET expires_at = now() + interval '15 minutes';
    RETURN jsonb_build_object('ok', true);

  ELSIF p_action = 'check_webhook_idempotency' THEN
    SELECT EXISTS(
      SELECT 1 FROM public.am_stripe_webhook_events WHERE stripe_event_id = p_payload->>'stripe_event_id'
    ) INTO v_already;
    IF v_already THEN
      RETURN jsonb_build_object('already_processed', true);
    END IF;
    INSERT INTO public.am_stripe_webhook_events (stripe_event_id, event_type, stripe_session_id, status, details)
    VALUES (
      p_payload->>'stripe_event_id',
      COALESCE(p_payload->>'event_type', 'unknown'),
      p_payload->>'stripe_session_id',
      'processed',
      COALESCE(p_payload->'details', '{}'::jsonb)
    );
    RETURN jsonb_build_object('already_processed', false);

  ELSIF p_action = 'upsert_booking_payment' THEN
    -- 1. Upsert Customer if email or phone provided
    IF COALESCE(p_payload->>'client_email', '') <> '' THEN
      SELECT id INTO v_customer_id FROM public.am_customers
      WHERE lower(email) = lower(p_payload->>'client_email') LIMIT 1;
    END IF;
    IF v_customer_id IS NULL AND COALESCE(p_payload->>'phone_normalized', '') <> '' THEN
      SELECT id INTO v_customer_id FROM public.am_customers
      WHERE phone_normalized = p_payload->>'phone_normalized' LIMIT 1;
    END IF;

    IF v_customer_id IS NULL THEN
      INSERT INTO public.am_customers (
        email, phone_normalized, phone_display, full_name, street_address,
        postal_code, city, distance_km_from_miramas, stripe_customer_id,
        first_acquisition_channel, first_booking_at, last_booking_at
      ) VALUES (
        NULLIF(lower(trim(COALESCE(p_payload->>'client_email', ''))), ''),
        NULLIF(p_payload->>'phone_normalized', ''),
        NULLIF(p_payload->>'client_phone', ''),
        COALESCE(NULLIF(p_payload->>'client_name', ''), 'Client Air G Énergie'),
        NULLIF(p_payload->>'client_address', ''),
        NULLIF(p_payload->>'client_postal_code', ''),
        COALESCE(NULLIF(p_payload->>'client_city', ''), 'Miramas'),
        COALESCE((p_payload->>'distance_km')::numeric, 10.0),
        NULLIF(p_payload->>'stripe_customer_id', ''),
        COALESCE(p_payload->>'acquisition_channel', 'direct'),
        COALESCE((p_payload->>'booked_at')::timestamptz, now()),
        COALESCE((p_payload->>'booked_at')::timestamptz, now())
      ) RETURNING id INTO v_customer_id;
    ELSE
      UPDATE public.am_customers
      SET full_name = COALESCE(NULLIF(p_payload->>'client_name', ''), full_name),
          email = COALESCE(NULLIF(lower(trim(COALESCE(p_payload->>'client_email', ''))), ''), email),
          phone_display = COALESCE(NULLIF(p_payload->>'client_phone', ''), phone_display),
          street_address = COALESCE(NULLIF(p_payload->>'client_address', ''), street_address),
          postal_code = COALESCE(NULLIF(p_payload->>'client_postal_code', ''), postal_code),
          city = COALESCE(NULLIF(p_payload->>'client_city', ''), city),
          stripe_customer_id = COALESCE(NULLIF(p_payload->>'stripe_customer_id', ''), stripe_customer_id),
          last_booking_at = GREATEST(COALESCE(last_booking_at, '-infinity'::timestamptz), COALESCE((p_payload->>'booked_at')::timestamptz, now()))
      WHERE id = v_customer_id;
    END IF;

    -- 2. Upsert Booking
    INSERT INTO public.am_bookings (
      stripe_session_id, customer_id, service_id, service_name, composition,
      is_vrv, unit_counts, duration_mins, travel_mins, distance_km,
      scheduled_date, time_slot, slot_start_time, client_name, client_email,
      client_phone, client_address, client_postal_code, client_city, client_notes,
      amount_quoted_ttc, amount_paid_ttc, amount_ht, tva_rate,
      amount_refunded_ttc, stripe_fee_eur, amount_net_collected_eur,
      payment_status, intervention_status, funnel_step, acquisition_channel,
      utm_source, utm_medium, utm_campaign, utm_term, utm_content,
      gclid, gbraid, wbraid, landing_page, referrer, consent_ads_granted,
      invoice_pdf_url, hosted_invoice_url, booked_at
    ) VALUES (
      NULLIF(p_payload->>'stripe_session_id', ''),
      v_customer_id,
      COALESCE(p_payload->>'service_id', 'preventive'),
      COALESCE(p_payload->>'service_name', 'Entretien climatisation'),
      NULLIF(p_payload->>'composition', ''),
      COALESCE((p_payload->>'is_vrv')::boolean, false),
      p_payload->'unit_counts',
      COALESCE((p_payload->>'duration_mins')::int, 45),
      COALESCE((p_payload->>'travel_mins')::int, 30),
      COALESCE((p_payload->>'distance_km')::numeric, 10.0),
      NULLIF(p_payload->>'scheduled_date', '')::date,
      NULLIF(p_payload->>'time_slot', ''),
      NULLIF(p_payload->>'slot_start_time', ''),
      COALESCE(NULLIF(p_payload->>'client_name', ''), 'Client'),
      NULLIF(p_payload->>'client_email', ''),
      NULLIF(p_payload->>'client_phone', ''),
      NULLIF(p_payload->>'client_address', ''),
      NULLIF(p_payload->>'client_postal_code', ''),
      COALESCE(NULLIF(p_payload->>'client_city', ''), 'Miramas'),
      NULLIF(p_payload->>'client_notes', ''),
      COALESCE((p_payload->>'amount_quoted_ttc')::numeric, 0),
      COALESCE((p_payload->>'amount_paid_ttc')::numeric, 0),
      COALESCE((p_payload->>'amount_ht')::numeric, 0),
      COALESCE((p_payload->>'tva_rate')::numeric, 20.0),
      COALESCE((p_payload->>'amount_refunded_ttc')::numeric, 0),
      COALESCE((p_payload->>'stripe_fee_eur')::numeric, 0),
      COALESCE((p_payload->>'amount_net_collected_eur')::numeric, 0),
      COALESCE(p_payload->>'payment_status', 'checkout_started'),
      COALESCE(p_payload->>'intervention_status', 'pending_payment'),
      COALESCE((p_payload->>'funnel_step')::int, 5),
      COALESCE(p_payload->>'acquisition_channel', 'direct'),
      NULLIF(p_payload->>'utm_source', ''),
      NULLIF(p_payload->>'utm_medium', ''),
      NULLIF(p_payload->>'utm_campaign', ''),
      NULLIF(p_payload->>'utm_term', ''),
      NULLIF(p_payload->>'utm_content', ''),
      NULLIF(p_payload->>'gclid', ''),
      NULLIF(p_payload->>'gbraid', ''),
      NULLIF(p_payload->>'wbraid', ''),
      NULLIF(p_payload->>'landing_page', ''),
      NULLIF(p_payload->>'referrer', ''),
      COALESCE((p_payload->>'consent_ads_granted')::boolean, false),
      NULLIF(p_payload->>'invoice_pdf_url', ''),
      NULLIF(p_payload->>'hosted_invoice_url', ''),
      COALESCE((p_payload->>'booked_at')::timestamptz, now())
    )
    ON CONFLICT (stripe_session_id) DO UPDATE SET
      customer_id = EXCLUDED.customer_id,
      amount_paid_ttc = EXCLUDED.amount_paid_ttc,
      amount_ht = EXCLUDED.amount_ht,
      amount_refunded_ttc = EXCLUDED.amount_refunded_ttc,
      stripe_fee_eur = EXCLUDED.stripe_fee_eur,
      amount_net_collected_eur = EXCLUDED.amount_net_collected_eur,
      payment_status = EXCLUDED.payment_status,
      intervention_status = CASE
        WHEN public.am_bookings.intervention_status = 'completed' THEN 'completed'
        ELSE EXCLUDED.intervention_status
      END,
      funnel_step = GREATEST(public.am_bookings.funnel_step, EXCLUDED.funnel_step),
      invoice_pdf_url = COALESCE(EXCLUDED.invoice_pdf_url, public.am_bookings.invoice_pdf_url),
      hosted_invoice_url = COALESCE(EXCLUDED.hosted_invoice_url, public.am_bookings.hosted_invoice_url)
    RETURNING id INTO v_booking_id;

    -- 3. Upsert Stripe Payment if stripe_session_id present
    IF COALESCE(p_payload->>'stripe_session_id', '') <> '' THEN
      INSERT INTO public.am_stripe_payments (
        stripe_session_id, stripe_payment_intent_id, stripe_charge_id, stripe_invoice_id,
        booking_id, customer_id, service_id, service_name,
        amount_gross_ttc, amount_ht, amount_refunded_ttc, stripe_fee_eur, amount_net_eur,
        status, failure_reason, invoice_pdf_url, hosted_invoice_url,
        paid_at, refunded_at, stripe_created_at, raw_metadata
      ) VALUES (
        p_payload->>'stripe_session_id',
        NULLIF(p_payload->>'stripe_payment_intent_id', ''),
        NULLIF(p_payload->>'stripe_charge_id', ''),
        NULLIF(p_payload->>'stripe_invoice_id', ''),
        v_booking_id,
        v_customer_id,
        p_payload->>'service_id',
        p_payload->>'service_name',
        COALESCE((p_payload->>'amount_paid_ttc')::numeric, 0),
        COALESCE((p_payload->>'amount_ht')::numeric, 0),
        COALESCE((p_payload->>'amount_refunded_ttc')::numeric, 0),
        COALESCE((p_payload->>'stripe_fee_eur')::numeric, 0),
        COALESCE((p_payload->>'amount_net_collected_eur')::numeric, 0),
        COALESCE(p_payload->>'payment_status', 'checkout_started'),
        NULLIF(p_payload->>'failure_reason', ''),
        NULLIF(p_payload->>'invoice_pdf_url', ''),
        NULLIF(p_payload->>'hosted_invoice_url', ''),
        NULLIF(p_payload->>'paid_at', '')::timestamptz,
        NULLIF(p_payload->>'refunded_at', '')::timestamptz,
        COALESCE((p_payload->>'booked_at')::timestamptz, now()),
        COALESCE(p_payload->'raw_metadata', '{}'::jsonb)
      )
      ON CONFLICT (stripe_session_id) DO UPDATE SET
        stripe_payment_intent_id = COALESCE(EXCLUDED.stripe_payment_intent_id, public.am_stripe_payments.stripe_payment_intent_id),
        stripe_charge_id = COALESCE(EXCLUDED.stripe_charge_id, public.am_stripe_payments.stripe_charge_id),
        stripe_invoice_id = COALESCE(EXCLUDED.stripe_invoice_id, public.am_stripe_payments.stripe_invoice_id),
        amount_gross_ttc = EXCLUDED.amount_gross_ttc,
        amount_ht = EXCLUDED.amount_ht,
        amount_refunded_ttc = EXCLUDED.amount_refunded_ttc,
        stripe_fee_eur = EXCLUDED.stripe_fee_eur,
        amount_net_eur = EXCLUDED.amount_net_eur,
        status = EXCLUDED.status,
        failure_reason = COALESCE(EXCLUDED.failure_reason, public.am_stripe_payments.failure_reason),
        invoice_pdf_url = COALESCE(EXCLUDED.invoice_pdf_url, public.am_stripe_payments.invoice_pdf_url),
        hosted_invoice_url = COALESCE(EXCLUDED.hosted_invoice_url, public.am_stripe_payments.hosted_invoice_url),
        paid_at = COALESCE(EXCLUDED.paid_at, public.am_stripe_payments.paid_at),
        refunded_at = COALESCE(EXCLUDED.refunded_at, public.am_stripe_payments.refunded_at);

      -- Release temporary slot hold if expired or paid
      IF (p_payload->>'payment_status') IN ('paid', 'expired', 'failed', 'refunded') THEN
        DELETE FROM public.am_slot_holds WHERE stripe_session_id = p_payload->>'stripe_session_id';
      END IF;
    END IF;

    -- 4. Recalculate Customer LTV aggregates deterministically
    UPDATE public.am_customers c
    SET total_bookings_count = sub.tot_cnt,
        paid_bookings_count = sub.paid_cnt,
        ltv_gross_ttc = sub.gross_ttc,
        ltv_net_ttc = sub.net_ttc
    FROM (
      SELECT
        customer_id,
        count(*)::int AS tot_cnt,
        count(*) FILTER (WHERE payment_status IN ('paid', 'partially_refunded'))::int AS paid_cnt,
        COALESCE(sum(amount_paid_ttc), 0) AS gross_ttc,
        COALESCE(sum(amount_paid_ttc - amount_refunded_ttc), 0) AS net_ttc
      FROM public.am_bookings
      WHERE customer_id = v_customer_id
      GROUP BY customer_id
    ) sub
    WHERE c.id = v_customer_id;

    -- 5. Auto-enrich Customer Equipment when paid
    IF (p_payload->>'payment_status') = 'paid' AND COALESCE(p_payload->>'equipment_type', '') <> '' THEN
      IF NOT EXISTS (
        SELECT 1 FROM public.am_customer_equipments
        WHERE customer_id = v_customer_id AND equipment_type = (p_payload->>'equipment_type')
      ) THEN
        INSERT INTO public.am_customer_equipments (
          customer_id, equipment_type, equipment_label, units_count,
          recommended_service_id, last_service_date, next_recommended_date, legal_deadline_date
        ) VALUES (
          v_customer_id,
          p_payload->>'equipment_type',
          COALESCE(p_payload->>'service_name', 'Équipement CVC'),
          GREATEST(COALESCE((p_payload->>'units_total')::int, 1), 1),
          COALESCE(p_payload->>'service_id', 'preventive'),
          COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE),
          (COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE) + interval '12 months')::date,
          (COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE) + interval '24 months')::date
        );
      ELSE
        UPDATE public.am_customer_equipments
        SET last_service_date = GREATEST(COALESCE(last_service_date, '2000-01-01'::date), COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE)),
            next_recommended_date = (GREATEST(COALESCE(last_service_date, '2000-01-01'::date), COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE)) + interval '12 months')::date,
            legal_deadline_date = (GREATEST(COALESCE(last_service_date, '2000-01-01'::date), COALESCE(NULLIF(p_payload->>'scheduled_date', '')::date, CURRENT_DATE)) + interval '24 months')::date
        WHERE customer_id = v_customer_id AND equipment_type = (p_payload->>'equipment_type');
      END IF;
    END IF;

    RETURN jsonb_build_object('ok', true, 'booking_id', v_booking_id, 'customer_id', v_customer_id);
  END IF;

  RAISE EXCEPTION 'Unknown am_server_ingest action: %', p_action;
END;
$$;

GRANT EXECUTE ON FUNCTION public.am_server_ingest(TEXT, TEXT, JSONB) TO anon, authenticated;
