ALTER TABLE public.am_oauth_connections
  DROP CONSTRAINT IF EXISTS am_oauth_connections_provider_check;

ALTER TABLE public.am_oauth_connections
  ADD CONSTRAINT am_oauth_connections_provider_check
  CHECK (provider IN ('google_ads', 'google_business_profile', 'google_search_console', 'resend'));

CREATE OR REPLACE FUNCTION public.am_server_get_resend_key(p_secret TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, private
AS $$
DECLARE
  v_row RECORD;
BEGIN
  IF NOT private.verify_am_server_secret(p_secret) THEN
    RAISE EXCEPTION 'Unauthorized server secret' USING ERRCODE = '42501';
  END IF;

  SELECT
    account_identifier,
    encrypted_refresh_token,
    status
  INTO v_row
  FROM public.am_oauth_connections
  WHERE provider = 'resend'
    AND status = 'connected'
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  RETURN to_jsonb(v_row);
END;
$$;

REVOKE ALL ON FUNCTION public.am_server_get_resend_key(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.am_server_get_resend_key(TEXT) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.am_server_mark_ads_conversion_sent(
  p_secret TEXT,
  p_stripe_session_id TEXT,
  p_tx_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, private
AS $$
DECLARE
  v_updated INTEGER;
BEGIN
  IF NOT private.verify_am_server_secret(p_secret) THEN
    RAISE EXCEPTION 'Unauthorized server secret' USING ERRCODE = '42501';
  END IF;

  UPDATE public.am_bookings
  SET ads_conversion_sent_at = now(),
      ads_conversion_tx_id = COALESCE(NULLIF(p_tx_id, ''), stripe_session_id),
      updated_at = now()
  WHERE stripe_session_id = p_stripe_session_id;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN jsonb_build_object('ok', true, 'updated', v_updated);
END;
$$;

REVOKE ALL ON FUNCTION public.am_server_mark_ads_conversion_sent(TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.am_server_mark_ads_conversion_sent(TEXT, TEXT, TEXT) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.am_server_list_pending_ads_conversions(p_secret TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, private
AS $$
DECLARE
  v_rows JSONB;
BEGIN
  IF NOT private.verify_am_server_secret(p_secret) THEN
    RAISE EXCEPTION 'Unauthorized server secret' USING ERRCODE = '42501';
  END IF;

  SELECT COALESCE(jsonb_agg(to_jsonb(b)), '[]'::jsonb)
  INTO v_rows
  FROM (
    SELECT
      id,
      stripe_session_id,
      client_name,
      client_email,
      client_phone,
      amount_paid_ttc,
      gclid,
      gbraid,
      wbraid,
      consent_ads_granted,
      booked_at,
      updated_at
    FROM public.am_bookings
    WHERE payment_status = 'paid'
      AND ads_conversion_sent_at IS NULL
      AND stripe_session_id IS NOT NULL
      AND booked_at >= now() - interval '90 days'
      AND (
        gclid IS NOT NULL
        OR gbraid IS NOT NULL
        OR wbraid IS NOT NULL
        OR acquisition_channel = 'google_ads'
      )
    ORDER BY booked_at ASC
  ) b;

  RETURN v_rows;
END;
$$;

REVOKE ALL ON FUNCTION public.am_server_list_pending_ads_conversions(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.am_server_list_pending_ads_conversions(TEXT) TO anon, authenticated, service_role;
