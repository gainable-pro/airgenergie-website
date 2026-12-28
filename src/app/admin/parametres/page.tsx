'use client';

import React, { useEffect, useState } from 'react';
import { Save, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface SettingsData {
  ads_global_budget_cap_eur: number;
  ads_monthly_budget_cap_eur: number;
  ads_daily_budget_cap_eur: number;
  default_hourly_labor_cost_eur: number;
  default_fuel_cost_per_km_eur: number;
  gtm_container_id: string | null;
  ga4_measurement_id: string | null;
  google_ads_customer_id: string | null;
  google_ads_conversion_action_id: string | null;
  google_ads_tag_id?: string | null;
  google_ads_devis_label?: string | null;
  meta_pixel_id?: string | null;
  gbp_location_id: string | null;
  ads_kill_switch: boolean;
  automations_enabled: boolean;
}

interface AuditLogRow {
  id: number;
  actor_email: string;
  action_type: string;
  target_entity: string;
  created_at: string;
}

export default function AdminParametresPage() {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [envStatus, setEnvStatus] = useState<Record<string, boolean>>({});
  const [logs, setLogs] = useState<AuditLogRow[]>([]);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    const res = await fetch('/api/admin/settings');
    if (res.ok) {
      const json = await res.json();
      setSettings(json.settings);
      setEnvStatus(json.envStatus || {});
      setLogs(json.auditLogs || []);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => {
      void load();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'update_settings', ...settings }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    load();
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
          Paramètres, Sécurité &amp; Intégrations API
        </h1>
        <p style={{ fontSize: '0.88rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
          Toutes les clés API demeurent exclusivement côté serveur. Contrôlez ici vos plafonds de dépenses, vos identifiants de tracking et consultez le journal d&apos;audit immuable.
        </p>
      </div>

      {/* État des connecteurs serveur */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <ShieldCheck size={18} color="#0091DA" /> État des Intégrations Serveur
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem', fontSize: '0.83rem' }}>
          {[
            { k: 'stripeLiveConfigured', label: 'Stripe Live SDK v22' },
            { k: 'stripeWebhookConfigured', label: 'Stripe Webhooks Signés' },
            { k: 'googleCalendarConfigured', label: 'Google Calendar Service Account' },
            { k: 'progbatConfigured', label: 'ProGBat Facturation API v2' },
            { k: 'resendConfigured', label: 'Resend Emails Transactionnels' },
            { k: 'openaiConfigured', label: 'Moteur IA Serveur (OpenAI)' },
            { k: 'googleCloudProjectConfigured', label: 'Google Cloud Project ID (Ads API)' },
            { k: 'googleOAuthClientConfigured', label: 'Google OAuth 2.0 (Ads / GBP)' },
          ].map((item) => (
            <div key={item.k} style={{ padding: '0.65rem 0.85rem', borderRadius: '0.6rem', border: '1px solid #E2E8F0', background: '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{item.label}</span>
              <span style={{ fontWeight: 800, color: envStatus[item.k] ? '#059669' : '#D97706' }}>
                {envStatus[item.k] ? '🟢 Actif' : '⚪ À renseigner'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Formulaire Garde-fous & Identifiants Tracking */}
      {settings && (
        <form onSubmit={handleSave} style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.4rem', marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>
            Plafonds Budgétaires, Coûts Généraux &amp; Identifiants Tracking
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Plafond Global Google Ads (€)
              </label>
              <input
                type="number"
                value={settings.ads_global_budget_cap_eur}
                onChange={(e) => setSettings({ ...settings, ads_global_budget_cap_eur: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Plafond Mensuel Google Ads (€)
              </label>
              <input
                type="number"
                value={settings.ads_monthly_budget_cap_eur}
                onChange={(e) => setSettings({ ...settings, ads_monthly_budget_cap_eur: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Plafond Journalier Max (€/jour)
              </label>
              <input
                type="number"
                value={settings.ads_daily_budget_cap_eur}
                onChange={(e) => setSettings({ ...settings, ads_daily_budget_cap_eur: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Coût Carburant / Véhicule (€/km)
              </label>
              <input
                type="number"
                step="0.01"
                value={settings.default_fuel_cost_per_km_eur}
                onChange={(e) => setSettings({ ...settings, default_fuel_cost_per_km_eur: Number(e.target.value) })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1', fontWeight: 700 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                N° Client Google Ads (10 chiffres)
              </label>
              <input
                type="text"
                placeholder="1234567890"
                value={settings.google_ads_customer_id || ''}
                onChange={(e) => setSettings({ ...settings, google_ads_customer_id: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                ID Conteneur GTM (`GTM-XXXXXXX`)
              </label>
              <input
                type="text"
                placeholder="GTM-..."
                value={settings.gtm_container_id || ''}
                onChange={(e) => setSettings({ ...settings, gtm_container_id: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                ID Google Analytics 4 (`G-XXXXXXXX`)
              </label>
              <input
                type="text"
                placeholder="G-..."
                value={settings.ga4_measurement_id || ''}
                onChange={(e) => setSettings({ ...settings, ga4_measurement_id: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Balise Pixel Google Ads (`AW-XXXXXXXXXX`)
              </label>
              <input
                type="text"
                placeholder="AW-..."
                value={settings.google_ads_tag_id || ''}
                onChange={(e) => setSettings({ ...settings, google_ads_tag_id: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                Label Conversion RDV Devis (optionnel)
              </label>
              <input
                type="text"
                placeholder="AbCdEfGhIjKl..."
                value={settings.google_ads_devis_label || ''}
                onChange={(e) => setSettings({ ...settings, google_ads_devis_label: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, color: '#475569', marginBottom: '0.3rem' }}>
                ID Meta / Facebook Pixel (optionnel)
              </label>
              <input
                type="text"
                placeholder="123456789012345"
                value={settings.meta_pixel_id || ''}
                onChange={(e) => setSettings({ ...settings, meta_pixel_id: e.target.value })}
                style={{ width: '100%', padding: '0.55rem', borderRadius: '0.5rem', border: '1px solid #CBD5E1' }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              padding: '0.65rem 1.25rem',
              borderRadius: '0.6rem',
              border: 'none',
              background: saved ? '#10B981' : '#0091DA',
              color: '#FFF',
              fontWeight: 700,
              fontSize: '0.86rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
            {saved ? 'Paramètres enregistrés' : 'Enregistrer les paramètres'}
          </button>
        </form>
      )}

      {/* Journal d'audit des actions sensibles */}
      <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.25rem' }}>
        <h2 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.85rem' }}>
          Journal d&apos;Audit Sécurisé (`am_audit_logs`)
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
          <thead style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', color: '#475569' }}>
            <tr>
              <th style={{ padding: '0.6rem' }}>Horodatage</th>
              <th style={{ padding: '0.6rem' }}>Administrateur</th>
              <th style={{ padding: '0.6rem' }}>Action</th>
              <th style={{ padding: '0.6rem' }}>Cible</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                <td style={{ padding: '0.6rem', color: '#64748B' }}>
                  {new Date(l.created_at).toLocaleString('fr-FR')}
                </td>
                <td style={{ padding: '0.6rem', fontWeight: 600 }}>{l.actor_email}</td>
                <td style={{ padding: '0.6rem', fontWeight: 700, color: '#0091DA' }}>{l.action_type}</td>
                <td style={{ padding: '0.6rem' }}>{l.target_entity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
