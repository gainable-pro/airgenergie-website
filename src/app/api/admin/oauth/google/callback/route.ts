import { NextRequest, NextResponse } from 'next/server';
import {
  decryptOAuthToken,
  encryptOAuthToken,
  logAdminAudit,
  verifyAdminRequest,
} from '@/lib/admin-auth';
import { backfillPendingGoogleAdsConversions } from '@/lib/google-conversions-server';

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.redirect(new URL('/admin/login?next=/admin/google-ads', request.url));
  }

  const sp = request.nextUrl.searchParams;
  const code = sp.get('code');
  const state = sp.get('state') || '';
  const oauthErr = sp.get('error');
  const savedState = request.cookies.get('airg_oauth_state')?.value || '';

  if (oauthErr) {
    return NextResponse.redirect(
      new URL(`/admin/google-ads?oauth_error=${encodeURIComponent(oauthErr)}`, request.url)
    );
  }

  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(
      new URL('/admin/google-ads?oauth_error=invalid_oauth_state', request.url)
    );
  }

  const provider = state.split(':')[0] || 'google_ads';
  const { data: oauthRow } = await ctx.db
    .from('am_oauth_connections')
    .select('*')
    .eq('provider', provider)
    .maybeSingle();

  const clientId = (oauthRow?.oauth_client_id || process.env.GOOGLE_OAUTH_CLIENT_ID || '').trim();
  const clientSecret = oauthRow?.encrypted_client_secret
    ? decryptOAuthToken(oauthRow.encrypted_client_secret)
    : (process.env.GOOGLE_OAUTH_CLIENT_SECRET || '').trim();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      new URL('/admin/google-ads?oauth_error=missing_client_secret', request.url)
    );
  }

  const reqOrigin = new URL(request.url).origin;
  const origin = reqOrigin.includes('localhost') ? reqOrigin : 'https://www.airgenergie.fr';
  const redirectUri = `${origin}/api/admin/oauth/google/callback`;

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenJson = await tokenRes.json();
    if (!tokenRes.ok || !tokenJson.refresh_token) {
      const msg = tokenJson.error_description || tokenJson.error || 'no_refresh_token';
      return NextResponse.redirect(
        new URL(`/admin/google-ads?oauth_error=${encodeURIComponent(msg)}`, request.url)
      );
    }

    const grantedScopes = String(tokenJson.scope || 'https://www.googleapis.com/auth/adwords')
      .split(/\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const encryptedRefresh = encryptOAuthToken(tokenJson.refresh_token);
    await ctx.db.from('am_oauth_connections').upsert({
      provider,
      account_identifier: oauthRow?.account_identifier || null,
      conversion_action_id: oauthRow?.conversion_action_id || null,
      google_project_id: oauthRow?.google_project_id || 'airgenergie-calendar',
      oauth_client_id: clientId,
      encrypted_client_secret: oauthRow?.encrypted_client_secret || encryptOAuthToken(clientSecret),
      encrypted_refresh_token: encryptedRefresh,
      scopes: grantedScopes,
      status: 'connected',
      last_synced_at: null,
    });

    let backfillSummary: Record<string, unknown> = {};
    if (provider === 'google_ads') {
      const bf = await backfillPendingGoogleAdsConversions();
      backfillSummary = { backfilledAttempted: bf.attempted, backfilledSent: bf.sent };
    }

    await logAdminAudit(
      ctx.db,
      ctx.user.email || 'admin',
      'GOOGLE_OAUTH_CONNECTED',
      'am_oauth_connections',
      provider,
      { scopes: grantedScopes, ...backfillSummary }
    );

    const res = NextResponse.redirect(new URL('/admin/google-ads?oauth=connected', request.url));
    res.cookies.delete('airg_oauth_state');
    return res;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'oauth_exchange_failed';
    return NextResponse.redirect(
      new URL(`/admin/google-ads?oauth_error=${encodeURIComponent(msg)}`, request.url)
    );
  }
}
