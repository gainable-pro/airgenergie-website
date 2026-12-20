import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { verifyAdminRequest } from '@/lib/admin-auth';

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.redirect(new URL('/admin/login?next=/admin/google-ads', request.url));
  }

  const provider = request.nextUrl.searchParams.get('provider') || 'google_ads';
  const { data: oauthRow } = await ctx.db
    .from('am_oauth_connections')
    .select('*')
    .eq('provider', provider)
    .maybeSingle();

  const clientId = (oauthRow?.oauth_client_id || process.env.GOOGLE_OAUTH_CLIENT_ID || '').trim();
  if (!clientId) {
    return NextResponse.redirect(
      new URL('/admin/google-ads?oauth_error=missing_client_id', request.url)
    );
  }

  const reqOrigin = new URL(request.url).origin;
  const origin = reqOrigin.includes('localhost') ? reqOrigin : 'https://www.airgenergie.fr';
  const redirectUri = `${origin}/api/admin/oauth/google/callback`;
  const stateNonce = crypto.randomBytes(16).toString('hex');
  const state = `${provider}:${stateNonce}`;

  const scopes =
    provider === 'google_business_profile'
      ? 'https://www.googleapis.com/auth/business.manage'
      : 'https://www.googleapis.com/auth/adwords https://www.googleapis.com/auth/datamanager';

  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('scope', scopes);
  authUrl.searchParams.set('access_type', 'offline');
  authUrl.searchParams.set('prompt', 'consent');
  authUrl.searchParams.set('state', state);

  const response = NextResponse.redirect(authUrl.toString());
  response.cookies.set('airg_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });
  return response;
}
