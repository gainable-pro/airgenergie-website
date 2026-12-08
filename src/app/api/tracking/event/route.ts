import { NextRequest, NextResponse } from 'next/server';
import { serverIngest } from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const stepNumber = Number(body?.step_number || 1);
    if (stepNumber < 1 || stepNumber > 9) {
      return NextResponse.json({ error: 'Invalid step' }, { status: 400 });
    }

    await serverIngest('funnel_event', {
      visitor_id: String(body.visitor_id || 'anon').slice(0, 80),
      step_number: stepNumber,
      step_name: String(body.step_name || 'page_view').slice(0, 64),
      service_id: body.service_id ? String(body.service_id).slice(0, 64) : null,
      page_path: body.page_path ? String(body.page_path).slice(0, 200) : '/',
      acquisition_channel: body.acquisition_channel ? String(body.acquisition_channel).slice(0, 64) : 'direct',
      utm_source: body.utm_source ? String(body.utm_source).slice(0, 120) : null,
      utm_medium: body.utm_medium ? String(body.utm_medium).slice(0, 120) : null,
      utm_campaign: body.utm_campaign ? String(body.utm_campaign).slice(0, 150) : null,
      utm_term: body.utm_term ? String(body.utm_term).slice(0, 150) : null,
      gclid: body.gclid ? String(body.gclid).slice(0, 180) : null,
      gbraid: body.gbraid ? String(body.gbraid).slice(0, 180) : null,
      wbraid: body.wbraid ? String(body.wbraid).slice(0, 180) : null,
      device_type: body.device_type ? String(body.device_type).slice(0, 20) : 'unknown',
      consent_granted: Boolean(body.consent_granted),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
