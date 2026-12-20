import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import crypto from 'crypto';

export const ADMIN_ACCESS_COOKIE = 'airg_am_access';
export const ADMIN_REFRESH_COOKIE = 'airg_am_refresh';

export function getAllowedAdminEmail(): string {
  return (process.env.ADMIN_ALLOWED_EMAIL || 'gmaroann@gmail.com').trim().toLowerCase();
}

export function createAnonServerClient(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    }
  );
}

export function createAuthedAdminClient(accessToken: string): SupabaseClient {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: { persistSession: false, autoRefreshToken: false },
      }
    );
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    }
  );
}

export interface VerifiedAdminContext {
  user: User;
  accessToken: string;
  refreshedTokens?: { accessToken: string; refreshToken: string };
  db: SupabaseClient;
}

export async function verifyAdminRequest(): Promise<VerifiedAdminContext | null> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ADMIN_ACCESS_COOKIE)?.value;
  const refreshToken = cookieStore.get(ADMIN_REFRESH_COOKIE)?.value;

  if (!accessToken && !refreshToken) {
    return null;
  }

  const anonClient = createAnonServerClient();
  const allowedEmail = getAllowedAdminEmail();

  if (accessToken) {
    const { data, error } = await anonClient.auth.getUser(accessToken);
    if (!error && data?.user) {
      const email = (data.user.email || '').toLowerCase();
      const role = data.user.app_metadata?.role;
      if (email === allowedEmail && role === 'admin') {
        return {
          user: data.user,
          accessToken,
          db: createAuthedAdminClient(accessToken),
        };
      }
      return null;
    }
  }

  if (refreshToken) {
    const { data: refreshed, error: refreshErr } = await anonClient.auth.refreshSession({
      refresh_token: refreshToken,
    });
    if (!refreshErr && refreshed?.session && refreshed.user) {
      const email = (refreshed.user.email || '').toLowerCase();
      const role = refreshed.user.app_metadata?.role;
      if (email === allowedEmail && role === 'admin') {
        const newAccess = refreshed.session.access_token;
        const newRefresh = refreshed.session.refresh_token;
        return {
          user: refreshed.user,
          accessToken: newAccess,
          refreshedTokens: { accessToken: newAccess, refreshToken: newRefresh },
          db: createAuthedAdminClient(newAccess),
        };
      }
    }
  }

  return null;
}

export function applyRefreshedAdminCookies<T>(response: NextResponse<T>, ctx: VerifiedAdminContext): NextResponse<T> {
  if (ctx.refreshedTokens) {
    const isProd = process.env.NODE_ENV === 'production';
    response.cookies.set(ADMIN_ACCESS_COOKIE, ctx.refreshedTokens.accessToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60,
    });
    response.cookies.set(ADMIN_REFRESH_COOKIE, ctx.refreshedTokens.refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 14,
    });
  }
  return response;
}

export async function logAdminAudit(
  db: SupabaseClient,
  actorEmail: string,
  actionType: string,
  targetEntity: string,
  targetId?: string | null,
  details?: Record<string, unknown>
) {
  try {
    await db.from('am_audit_logs').insert({
      actor_email: actorEmail,
      action_type: actionType,
      target_entity: targetEntity,
      target_id: targetId || null,
      details: details || {},
    });
  } catch (err) {
    console.warn('[AuditLog] Failed to insert audit event:', err);
  }
}

export function getDerivedServerIngestSecret(): string | null {
  if (process.env.AM_SERVER_INGEST_SECRET) {
    return process.env.AM_SERVER_INGEST_SECRET;
  }
  if (process.env.STRIPE_WEBHOOK_SECRET) {
    return crypto
      .createHmac('sha256', process.env.STRIPE_WEBHOOK_SECRET)
      .update('airgenergie_am_ingest_v1')
      .digest('hex');
  }
  return null;
}

export async function serverIngest(action: string, payload: Record<string, unknown>) {
  const secret = getDerivedServerIngestSecret();
  if (!secret) {
    console.warn('[serverIngest] Aucun secret serveur configuré');
    return null;
  }
  const client = createAnonServerClient();
  const { data, error } = await client.rpc('am_server_ingest', {
    p_server_secret: secret,
    p_action: action,
    p_payload: payload,
  });
  if (error) {
    console.error(`[serverIngest:${action}] RPC Error:`, error.message);
    return null;
  }
  return data;
}

function getOAuthCipherKey(): Buffer {
  const hexKey = process.env.OAUTH_ENCRYPTION_KEY || '';
  if (hexKey.length === 64) {
    return Buffer.from(hexKey, 'hex');
  }
  const seed = hexKey || process.env.STRIPE_WEBHOOK_SECRET || process.env.STRIPE_SECRET_KEY || '';
  if (!seed) throw new Error('Clé de chiffrement serveur manquante');
  return crypto.createHmac('sha256', seed).update('airgenergie_oauth_aes256_v1').digest();
}

export function encryptOAuthToken(plaintext: string): string {
  const key = getOAuthCipherKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptOAuthToken(ciphertext: string): string {
  const [ivHex, tagHex, encHex] = ciphertext.split(':');
  if (!ivHex || !tagHex || !encHex) throw new Error('Invalid encrypted token format');

  const candidateKeys: Buffer[] = [getOAuthCipherKey()];
  for (const seed of [process.env.STRIPE_WEBHOOK_SECRET, process.env.STRIPE_SECRET_KEY]) {
    if (seed) {
      candidateKeys.push(crypto.createHmac('sha256', seed).update('airgenergie_oauth_aes256_v1').digest());
    }
  }

  let lastErr: unknown;
  for (const key of candidateKeys) {
    try {
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
      decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
      const decrypted = Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]);
      return decrypted.toString('utf8');
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Unable to decrypt token');
}
