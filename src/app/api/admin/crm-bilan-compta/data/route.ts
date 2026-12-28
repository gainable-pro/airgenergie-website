import { NextRequest, NextResponse } from 'next/server';
import zlib from 'node:zlib';
import { applyRefreshedAdminCookies, verifyAdminRequest } from '@/lib/admin-auth';
import { deduplicateHistoricalBookings } from '@/lib/booking-cleaners';
import { resolveProgbatToken } from '@/lib/progbat-admin';

export const maxDuration = 60;

const PROGBAT_API_URL = (process.env.PROGBAT_API_URL || 'https://api.progbat.com/v2').replace(/\/+$/, '');
const CACHE_TTL_MS = 15 * 60 * 1000;

async function progbatGet(token: string, endpoint: string): Promise<unknown> {
  if (!token) {
    throw new Error('PROGBAT_API_TOKEN manquant');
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

async function fetchAllPages(token: string, endpoint: string, limit = 100, maxPages = 40): Promise<unknown[]> {
  const results: unknown[] = [];
  let offset = 0;
  for (let page = 0; page < maxPages; page++) {
    const sep = endpoint.includes('?') ? '&' : '?';
    const batch = await progbatGet(token, `${endpoint}${sep}limit=${limit}&offset=${offset}`);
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

async function syncProgbatLive(token: string) {
  const t0 = Date.now();
  const [company, me, addresses, bankAccounts, taxes, boards, bills, quotes] = await Promise.all([
    progbatGet(token, '/clients/me').catch(() => null),
    progbatGet(token, '/me').catch(() => null),
    progbatGet(token, '/company/addresses').catch(() => []),
    progbatGet(token, '/company/bank-accounts').catch(() => []),
    progbatGet(token, '/company/taxes').catch(() => []),
    progbatGet(token, '/company/boards').catch(() => []),
    fetchAllPages(token, '/company/bills'),
    fetchAllPages(token, '/company/quotes'),
  ]);

  const [supplierBills, businesses, yards, elements, structures, clients, suppliers, prospects, transactions] =
    await Promise.all([
      fetchAllPages(token, '/company/supplier-bills'),
      fetchAllPages(token, '/company/business'),
      fetchAllPages(token, '/company/yards'),
      fetchAllPages(token, '/company/library/elements'),
      fetchAllPages(token, '/company/library/structures'),
      fetchAllPages(token, '/company/thirds?type=2'),
      fetchAllPages(token, '/company/thirds?type=1'),
      fetchAllPages(token, '/company/thirds?type=4'),
      fetchAllPages(token, '/company/transactions').catch(() => []),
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

const EMPTY_PROGBAT = {
  syncedAt: null,
  company: null,
  me: null,
  addresses: [],
  bankAccounts: [],
  taxes: [],
  boards: [],
  bills: [],
  quotes: [],
  supplierBills: [],
  businesses: [],
  yards: [],
  elements: [],
  structures: [],
  clients: [],
  suppliers: [],
  prospects: [],
  transactions: [],
};

export async function GET(request: NextRequest) {
  const ctx = await verifyAdminRequest();
  if (!ctx) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const forceRefresh = request.nextUrl.searchParams.get('refresh') === '1';

  const [progbatToken, cacheRowsRes, leadsRes, customersRes, equipmentsRes, bookingsRes, paymentsRes, costsRes, goalsRes, adsRes, funnelRes] =
    await Promise.all([
      resolveProgbatToken(ctx.db),
      ctx.db
        .from('am_crm_cache')
        .select('cache_key, payload, updated_at')
        .in('cache_key', ['bank_reconciliation', 'progbat_cache', 'accounting_bilan_archive']),
      ctx.db.from('leads').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_customers').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_customer_equipments').select('*').order('next_recommended_date', { ascending: true, nullsFirst: false }),
      ctx.db.from('am_bookings').select('*').order('created_at', { ascending: false }),
      ctx.db.from('am_stripe_payments').select('*').order('stripe_created_at', { ascending: false }),
      ctx.db.from('am_service_costs').select('*'),
      ctx.db.from('am_monthly_goals').select('*'),
      ctx.db.from('am_ads_metrics_daily').select('*'),
      ctx.db.from('am_funnel_events').select('step_number, step_name, acquisition_channel, visitor_id').limit(10000),
    ]);

  const cacheRows = cacheRowsRes.data || [];
  const bankRow = cacheRows.find((r) => r.cache_key === 'bank_reconciliation');
  const progbatRow = cacheRows.find((r) => r.cache_key === 'progbat_cache');
  const accountingRow = cacheRows.find((r) => r.cache_key === 'accounting_bilan_archive');

  const bankRecon = bankRow ? decodeCachePayload<Record<string, unknown>>(bankRow.payload) : null;
  const accounting = accountingRow ? decodeCachePayload<Record<string, unknown>>(accountingRow.payload) : null;
  let progbat = progbatRow ? decodeCachePayload<Record<string, unknown>>(progbatRow.payload) : null;

  const syncedAtStr = typeof progbat?.syncedAt === 'string' ? progbat.syncedAt : progbatRow?.updated_at || null;
  const cacheAgeMs = syncedAtStr ? Date.now() - new Date(syncedAtStr).getTime() : Infinity;

  if ((forceRefresh || !progbat || cacheAgeMs > CACHE_TTL_MS) && progbatToken) {
    try {
      const freshProgbat = await syncProgbatLive(progbatToken);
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

  const funnelMap = new Map<
    string,
    { step_number: number; step_name: string; acquisition_channel: string; events: number; visitors: Set<string> }
  >();
  for (const ev of funnelRes.data || []) {
    const sn = Number(ev.step_number || 1);
    const sname = String(ev.step_name || 'page_view');
    const ch = String(ev.acquisition_channel || 'direct');
    const key = `${sn}|${sname}|${ch}`;
    let entry = funnelMap.get(key);
    if (!entry) {
      entry = { step_number: sn, step_name: sname, acquisition_channel: ch, events: 0, visitors: new Set() };
      funnelMap.set(key, entry);
    }
    entry.events++;
    if (ev.visitor_id) entry.visitors.add(String(ev.visitor_id));
  }
  const funnelSummary = Array.from(funnelMap.values()).map((f) => ({
    step_number: f.step_number,
    step_name: f.step_name,
    acquisition_channel: f.acquisition_channel,
    events: f.events,
    unique_visitors: f.visitors.size,
  }));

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
    funnel_summary: funnelSummary,
  };

  const res = NextResponse.json({
    progbat: progbat || EMPTY_PROGBAT,
    supabase,
    bankRecon,
    accounting,
  });
  return applyRefreshedAdminCookies(res, ctx);
}
