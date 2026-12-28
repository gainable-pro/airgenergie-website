import { SupabaseClient } from '@supabase/supabase-js';

export async function resolveProgbatToken(db: SupabaseClient): Promise<string> {
  const envTok = (process.env.PROGBAT_API_TOKEN || process.env.PROGBAT_API_KEY || '').trim();
  if (envTok) return envTok;
  try {
    const { data } = await db.rpc('am_admin_get_progbat_token');
    if (typeof data === 'string' && data.trim()) return data.trim();
  } catch (err) {
    console.warn('[CRM Bilan Compta] Unable to read progbat token from RPC:', err);
  }
  return '';
}
