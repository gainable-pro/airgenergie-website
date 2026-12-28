import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import {
  applyValidatedEntretienOptimizations,
  buildAndPushPausedDevisCampaignV1,
  runLiveGoogleAdsDeepAudit,
} from '@/lib/google-ads-deep-audit';

export const dynamic = 'force-dynamic';

/**
 * Synchronisation strictement en LECTURE SEULE (GAQL v26 googleAds:search uniquement)
 * vers public.am_crm_cache ('google_ads_live_deep_audit', protégé par RLS admin).
 * Authentifiée soit par CRON_SECRET Vercel, soit par un jeton unique à usage unique
 * stocké en SHA-256 dans private.am_ads_sync_nonce. Ne renvoie aucune donnée sensible.
 */
export async function POST(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: 'Configuration serveur incomplète' }, { status: 500 });
  }

  const db = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');
  const rawNonce = request.headers.get('x-ads-sync-nonce') || '';

  let authorized = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);

  if (!authorized && rawNonce.length >= 32) {
    const nonceSha256 = crypto.createHash('sha256').update(rawNonce).digest('hex');
    const { data: consumed } = await db.rpc('am_consume_ads_audit_nonce', {
      p_nonce_sha256: nonceSha256,
    });
    authorized = Boolean(consumed);
  }

  if (!authorized) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  let mode = 'audit';
  try {
    const body = await request.json();
    if (body?.mode === 'apply_entretien_v1') mode = 'apply_entretien_v1';
    if (body?.mode === 'create_paused_devis_v1') mode = 'create_paused_devis_v1';
  } catch {
    // default read-only audit
  }

  if (mode === 'apply_entretien_v1') {
    const optRes = await applyValidatedEntretienOptimizations(db);
    if (!optRes.ok) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }
    return NextResponse.json({ ok: true, applied: true });
  }

  if (mode === 'create_paused_devis_v1') {
    const devRes = await buildAndPushPausedDevisCampaignV1(db);
    if (!devRes.ok) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }
    return NextResponse.json({ ok: true, createdPaused: true });
  }

  const res = await runLiveGoogleAdsDeepAudit(db);
  if (!res.ok) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true, auditedAt: res.auditedAt });
}
