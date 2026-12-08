export interface GainableAirGSyncPayload {
  externalId?: string;
  receivedAt?: string;
  sourceChannel: string;
  type?: string;
  nom: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  ville?: string;
  code_postal?: string;
  adresse?: string;
  projet?: string;
  message?: string;
  scheduledAt?: string;
  timeSlot?: string;
  amountLabel?: string;
  invoiceUrl?: string;
}

const GAINABLE_SYNC_ENDPOINT =
  process.env.GAINABLE_AIRG_SYNC_URL ||
  'https://www.gainable.fr/api/airgenergie/sync-lead';

const GAINABLE_SYNC_SECRET =
  process.env.AIRG_GAINABLE_SYNC_SECRET ||
  'airg_gainable_sync_2026_9f8e7d6c5b4a';

export async function pushDemandToGainableAirGEnergie(
  payload: GainableAirGSyncPayload
): Promise<void> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(GAINABLE_SYNC_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-airgenergie-sync-key': GAINABLE_SYNC_SECRET,
      },
      body: JSON.stringify({
        ...payload,
        receivedAt: payload.receivedAt || new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.warn(
        `⚠️ Gainable Air G Énergie sync HTTP ${res.status}:`,
        errText.slice(0, 200)
      );
    } else {
      console.log(`✅ Demande synchronisée sur le compte Gainable.fr AIR G ENERGIE (${payload.nom})`);
    }
  } catch (err: any) {
    console.warn('⚠️ Gainable Air G Énergie sync warning:', err?.message || err);
  }
}
