CREATE SCHEMA IF NOT EXISTS private;

CREATE TABLE IF NOT EXISTS private.am_ads_sync_nonce (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  nonce_sha256 text NOT NULL,
  expires_at timestamptz NOT NULL
);

REVOKE ALL ON TABLE private.am_ads_sync_nonce FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.am_consume_ads_audit_nonce(p_nonce_sha256 text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $$
DECLARE
  v_matched boolean := false;
BEGIN
  IF (SELECT current_user) <> 'postgres' AND COALESCE(current_setting('request.jwt.claim.role', true), '') <> 'service_role' THEN
    RETURN false;
  END IF;

  UPDATE private.am_ads_sync_nonce
  SET expires_at = now() - interval '1 second'
  WHERE id = 1
    AND nonce_sha256 = p_nonce_sha256
    AND expires_at > now()
  RETURNING true INTO v_matched;

  RETURN COALESCE(v_matched, false);
END;
$$;

REVOKE ALL ON FUNCTION public.am_consume_ads_audit_nonce(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.am_consume_ads_audit_nonce(text) TO service_role;
