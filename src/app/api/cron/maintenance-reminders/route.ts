import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import {
  buildMaintenanceReminderEmail,
  isEligibleMaintenanceEquipment,
} from '@/lib/maintenance-reminders';
import { syncBookingsToEquipments } from '@/lib/maintenance-reminders-server';

/**
 * Cron quotidien automatique (Vercel Cron : tous les jours à 08:00 UTC)
 * Envoie les rappels d'entretien 2 mois avant la date anniversaire (+10 mois)
 * uniquement pour les prestations d'entretien (Diagnostics/Devis exclus).
 * Les réservations en Curatif basculent automatiquement vers l'Entretien Préventif.
 */
export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: 'Configuration Supabase service role manquante.' },
      { status: 500 }
    );
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'RESEND_API_KEY manquante.' }, { status: 500 });
  }

  const db = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Synchronise automatiquement les nouvelles et anciennes réservations payées avant l'envoi
  await syncBookingsToEquipments(db);

  const [equipmentsRes, customersRes] = await Promise.all([
    db.from('am_customer_equipments').select('*').neq('reminder_status', 'sent'),
    db.from('am_customers').select('*'),
  ]);

  if (equipmentsRes.error) {
    return NextResponse.json({ error: equipmentsRes.error.message }, { status: 500 });
  }

  const customersMap = new Map<string, any>();
  for (const c of customersRes.data || []) {
    customersMap.set(c.id, c);
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.airgenergie.fr';
  const resend = new Resend(process.env.RESEND_API_KEY);
  const now = new Date();

  let sentCount = 0;
  let skippedExcluded = 0;
  let skippedNotDueYet = 0;
  let skippedOptOutOrNoEmail = 0;
  const errors: string[] = [];

  for (const eq of equipmentsRes.data || []) {
    if (!isEligibleMaintenanceEquipment(eq)) {
      skippedExcluded++;
      continue;
    }

    const cust = customersMap.get(eq.customer_id);
    if (!cust || !cust.email || cust.marketing_opt_out) {
      skippedOptOutOrNoEmail++;
      continue;
    }

    const built = buildMaintenanceReminderEmail(eq, cust, baseUrl);
    if (!built.schedule.isDueNow) {
      skippedNotDueYet++;
      continue;
    }

    try {
      await resend.emails.send({
        from: 'Air G Énergie <contact@airgenergie.com>',
        to: [cust.email],
        replyTo: 'contact@airgenergie.fr',
        subject: built.subject,
        headers: {
          'List-Unsubscribe': `<${built.unsubscribeUrl}>`,
        },
        html: built.html,
      });

      await db
        .from('am_customer_equipments')
        .update({
          last_reminder_sent_at: now.toISOString(),
          reminder_status: 'sent',
        })
        .eq('id', eq.id);

      sentCount++;
    } catch (err: any) {
      errors.push(`${eq.id} (${cust.email}): ${err?.message || 'Erreur Resend'}`);
    }
  }

  return NextResponse.json({
    ok: true,
    executedAt: now.toISOString(),
    sentCount,
    skippedExcluded,
    skippedNotDueYet,
    skippedOptOutOrNoEmail,
    errors,
  });
}
