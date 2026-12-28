import { NextRequest, NextResponse } from 'next/server';
import zlib from 'node:zlib';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';
import { deduplicateHistoricalBookings } from '@/lib/booking-cleaners';

export const maxDuration = 60;

const PROGBAT_API_URL = (process.env.PROGBAT_API_URL || 'https://api.progbat.com/v2').replace(/\/+$/, '');
const CACHE_TTL_MS = 15 * 60 * 1000;

async function progbatGet(endpoint: string): Promise<unknown> {
  const token = process.env.PROGBAT_API_TOKEN || process.env.PROGBAT_API_KEY || '';
  if (!token) {
    throw new Error('PROGBAT_API_TOKEN manquant sur le serveur');
  }
  const url = `${PROGBAT_API_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`ProGBat HTTP ${res.status}: ${txt.slice(0, 250)}`);
  }
  return res.json();
}

async function fetchAllPages(endpoint: string, limit = 100, maxPages = 40): Promise<unknown[]> {
  const results: unknown[] = [];
  let offset = 0;
  for (let page = 0; page < maxPages; page++) {
    const sep = endpoint.includes('?') ? '&' : '?';
    const batch = await progbatGet(`${endpoint}${sep}limit=${limit}&offset=${offset}`);
    if (!Array.isArray(batch) || batch.length === 0) break;
    results.push(...batch);
    if (batch.length < limit) break;
    offset += limit;
  }
  return results;
}

function decodeCachePayload<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  const obj = payload as Record<string, unknown>;
  if (typeof obj.gzip_b64 === 'string' && obj.gzip_b64.length > 0) {
    try {
      const jsonStr = zlib.gunzipSync(Buffer.from(obj.gzip_b64, 'base64')).toString('utf8');
      return JSON.parse(jsonStr) as T;
    } catch {
      return null;
    }
  }
  return payload as T;
}

function encodeCachePayload(data: unknown): { gzip_b64: string } {
  const gz = zlib.gzipSync(Buffer.from(JSON.stringify(data), 'utf8'));
  return { gzip_b64: gz.toString('base64') };
}

async function syncProgbatLive() {
  const t0 = Date.now();
  const [company, me, addresses, bankAccounts, taxes, boards, bills, quotes] = await Promise.all([
    progbatGet('/clients/me').catch(() => null),
    progbatGet('/me').catch(() => null),
    progbatGet('/company/addresses').catch(() => []),
    progbatGet('/company/bank-accounts').catch(() => []),
    progbatGet('/company/taxes').catch(() => []),
    progbatGet('/company/boards').catch(() => []),
    fetchAllPages('/company/bills'),
    fetchAllPages('/company/quotes'),
  ]);

  const [supplierBills, businesses, yards, elements, structures, clients, suppliers, prospects, transactions] =
    await Promise.all([
      fetchAllPages('/company/supplier-bills'),
      fetchAllPages('/company/business'),
      fetchAllPages('/company/yards'),
      fetchAllPages('/company/library/elements'),
      fetchAllPages('/company/library/structures'),
      fetchAllPages('/company/thirds?type=2'),
      fetchAllPages('/company/thirds?type=1'),
      fetchAllPages('/company/thirds?type=4'),
      fetchAllPages('/company/transactions').catch(() => []),
    ]);

  return {
    syncedAt: new Date().toISOString(),
    syncDurationMs: Date.now() - t0,
    company,
    me,
    addresses,
    bankAccounts,
    taxes,
    boards,
    bills,
    quotes,
    supplierBills,
    businesses,
    yards,
    elements,
    structures,
    clients,
    suppliers,
    prospects,
    transactions,
  };
}

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const forceRefresh = request.nextUrl.searchParams.get('refresh') === '1';

  const [cacheRowsRes, leadsRes, customersRes, equipmentsRes, bookingsRes, paymentsRes, costsRes, goalsRes, adsRes] =
    await Promise.all([
      ctx.db.from('am_crm_cache').select('cache_key, payload, updated_at').in('cache_key', ['bank_reconciliation', 'progbat_cache']),
      ctx.db.from('leads').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_customers').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_customer_equipments').select('*').order('next_recommended_date', { ascending: true, nullsFirst: false }),
      ctx.db.from('am_bookings').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_stripe_payments').select('*').order('stripe_created_at', { ascending: false }),
      ctx.db.from('am_service_costs').select('*'),
      ctx.db.from('am_monthly_goals').select('*'),
      ctx.db.from('am_ads_metrics_daily').select('*'),
    ]);

  const cacheRows = cacheRowsRes.data || [];
  const bankRow = cacheRows.find((r) => r.cache_key === 'bank_reconciliation');
  const progbatRow = cacheRows.find((r) => r.cache_key === 'progbat_cache');

  const bankRecon = bankRow ? decodeCachePayload<Record<string, unknown>>(bankRow.payload) : null;
  let progbat = progbatRow ? decodeCachePayload<Record<string, unknown>>(progbatRow.payload) : null;

  const syncedAtStr = typeof progbat?.syncedAt === 'string' ? progbat.syncedAt : progbatRow?.updated_at || null;
  const cacheAgeMs = syncedAtStr ? Date.now() - new Date(syncedAtStr).getTime() : Infinity;

  if ((forceRefresh || !progbat || cacheAgeMs > CACHE_TTL_MS) && process.env.PROGBAT_API_TOKEN) {
    try {
      const freshProgbat = await syncProgbatLive();
      progbat = freshProgbat;
      await ctx.db.from('am_crm_cache').upsert(
        {
          cache_key: 'progbat_cache',
          payload: encodeCachePayload(freshProgbat),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'cache_key' }
      );
    } catch (err) {
      console.warn('[CRM Bilan Compta] ProGBat live sync error, using cached snapshot if available:', err);
      if (!progbat) {
        return NextResponse.json(
          { error: err instanceof Error ? err.message : 'Erreur de synchronisation ProGBat' },
          { status: 502 }
        );
      }
    }
  }

  const customers = customersRes.data || [];
  const custMap = new Map(customers.map((c) => [c.id, c]));
  const equipments = (equipmentsRes.data || []).map((e) => {
    const c = custMap.get(e.customer_id);
    return {
      ...e,
      customer_name: c?.full_name || null,
      customer_city: c?.city || null,
      customer_phone: c?.phone_display || null,
      customer_email: c?.email || null,
    };
  });

  const supabase = {
    syncedAt: new Date().toISOString(),
    source: 'supabase_live',
    leads: leadsRes.data || [],
    customers,
    equipments,
    bookings: deduplicateHistoricalBookings(bookingsRes.data || []),
    payments: paymentsRes.data || [],
    service_costs: costsRes.data || [],
    monthly_goals: goalsRes.data || [],
    ads_daily: adsRes.data || [],
    funnel_summary: [],
  };

  const res = NextResponse.json({ progbat, supabase, bankRecon });
  return applyRefreshedAdminCookies(res, ctx);
}
