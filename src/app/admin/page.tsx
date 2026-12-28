'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Euro,
  CheckCircle2,
  Megaphone,
  TrendingUp,
  RefreshCw,
  Phone,
  ChevronDown,
  ChevronUp,
  MapPin,
  Wrench,
  ArrowRight,
  Calculator,
} from 'lucide-react';

interface UnpaidFollowUp {
  id: string;
  clientName: string;
  clientPhone: string | null;
  clientEmail: string | null;
  clientCity: string | null;
  clientPostalCode: string | null;
  serviceName: string;
  composition: string | null;
  amountQuotedTtc: number;
  scheduledDate: string | null;
  timeSlot: string | null;
  bookedAt: string;
  isFromAds: boolean;
}

interface LocalContactLead {
  id: string;
  fullName: string;
  phone: string | null;
  email: string | null;
  city: string | null;
  serviceType: string | null;
  message: string | null;
  status: string;
  createdAt: string;
}

interface DashboardResponse {
  filters: {
    from: string;
    to: string;
    prevFrom: string;
    prevTo: string;
    filterService: string;
    filterChannel: string;
    filterCity: string;
    filterCampaign: string;
  };
  kpis: {
    revenueTTC: number;
    revenueHT: number;
    grossTTC: number;
    refundedTTC: number;
    stripeFeesEur: number;
    netCollectedEur: number;
    periodTargetTTC: number;
    goalAchievementPct: number;
    totalBookingsCount: number;
    paidBookingsCount: number;
    abandonedCheckoutsCount: number;
    avgBasketTTC: number;
    adSpendEur: number;
    adsPaidCount: number;
    adsRevenueTTC: number;
    organicPaidCount: number;
    organicRevenueTTC: number;
    impressions: number;
    clicks: number;
    cpcEur: number;
    ctrPct: number;
    costPerPaidBookingEur: number;
    conversionRatePct: number;
    checkoutCompletionPct: number;
    roas: number | null;
    estimatedNetProfitEur: number;
    interventionHours: number;
    mobilizedHours: number;
    revenueTTCPerInterventionHour: number;
    revenueHTPerMobilizedHour: number;
    thisMonthRealTTC: number;
    forecastEndOfMonthTTC: number;
  };
  actionableFollowUps?: {
    unpaidBookings: UnpaidFollowUp[];
    localContactLeads: LocalContactLead[];
    spamFilteredCount: number;
  };
  breakdownByService: Array<{ serviceId: string; name: string; count: number; paidCount: number; revenueTTC: number }>;
  breakdownByChannel: Array<{ channel: string; total: number; paid: number; revenueTTC: number }>;
  breakdownByCity: Array<{ city: string; paid: number; revenueTTC: number }>;
  filterOptions: {
    services: Array<{ id: string; name: string; price: number }>;
    cities: string[];
    campaigns: string[];
  };
}

const fmtEur = (n: number | null | undefined) =>
  typeof n === 'number'
    ? n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'
    : '—';

const fmtDateShort = (iso: string | null | undefined) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
};

function getLast30DaysRange(): { from: string; to: string } {
  const now = new Date();
  const past = new Date(now.getTime() - 30 * 86400 * 1000);
  return {
    from: past.toISOString().slice(0, 10),
    to: now.toISOString().slice(0, 10),
  };
}

function getCurrentMonthRange(): { from: string; to: string } {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
  return {
    from: `${y}-${m}-01`,
    to: `${y}-${m}-${String(lastDay).padStart(2, '0')}`,
  };
}

export default function AcquisitionDashboardPage() {
  const defaultRange = getLast30DaysRange();
  const [preset, setPreset] = useState<'30d' | 'month' | 'winter2027' | 'year2026' | 'custom'>('30d');
  const [from, setFrom] = useState(defaultRange.from);
  const [to, setTo] = useState(defaultRange.to);
  const [serviceId, setServiceId] = useState('all');
  const [channel, setChannel] = useState('all');
  const [city, setCity] = useState('all');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ from, to, serviceId, channel, city, campaign: 'all' });
      const res = await fetch(`/api/admin/overview?${qs.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [from, to, serviceId, channel, city]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const applyPreset = (nextPreset: '30d' | 'month' | 'winter2027' | 'year2026') => {
    setPreset(nextPreset);
    if (nextPreset === '30d') {
      const r = getLast30DaysRange();
      setFrom(r.from);
      setTo(r.to);
    } else if (nextPreset === 'month') {
      const r = getCurrentMonthRange();
      setFrom(r.from);
      setTo(r.to);
    } else if (nextPreset === 'winter2027') {
      setFrom('2027-01-01');
      setTo('2027-04-30');
    } else if (nextPreset === 'year2026') {
      setFrom('2026-01-01');
      setTo('2026-12-31');
    }
  };

  const k = data?.kpis;
  const followUps = data?.actionableFollowUps;
  const unpaidList = followUps?.unpaidBookings || [];
  const contactLeads = followUps?.localContactLeads || [];
  const adsGainRatio =
    k && k.adSpendEur > 0 ? Math.round((k.adsRevenueTTC / k.adSpendEur) * 10) / 10 : null;

  return (
    <div>
      {/* En-tête clair & boutons de période en 1 clic */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.35rem',
        }}
      >
        <div>
          <h1 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.7rem)', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Tableau de bord — L&apos;essentiel
          </h1>
          <p style={{ fontSize: '0.86rem', color: '#64748B', margin: '0.25rem 0 0 0' }}>
            Vos vrais encaissements Stripe, vos dépenses Google Ads et les clients à rappeler.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link
            href="/admin/crm-bilan-compta"
            style={{
              padding: '0.52rem 0.95rem',
              borderRadius: '0.55rem',
              background: '#0F172A',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.82rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 4px 10px rgba(15, 23, 42, 0.14)',
            }}
          >
            <Calculator size={15} /> CRM Bilan Compta 360° →
          </Link>

          {[
            { id: '30d' as const, label: '30 derniers jours' },
            { id: 'month' as const, label: 'Mois en cours' },
            { id: 'winter2027' as const, label: 'Hiver Jan–Avr 2027' },
            { id: 'year2026' as const, label: 'Année 2026' },
          ].map((btn) => {
            const active = preset === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyPreset(btn.id)}
                style={{
                  padding: '0.5rem 0.85rem',
                  borderRadius: '0.55rem',
                  border: active ? '1.5px solid #0091DA' : '1px solid #CBD5E1',
                  background: active ? '#0091DA' : '#FFFFFF',
                  color: active ? '#FFFFFF' : '#334155',
                  fontWeight: 700,
                  fontSize: '0.81rem',
                  cursor: 'pointer',
                }}
              >
                {btn.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={loadData}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: '0.55rem',
              border: '1px solid #CBD5E1',
              background: '#FFFFFF',
              color: '#0F172A',
              fontWeight: 700,
              fontSize: '0.81rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <RefreshCw size={14} /> Actualiser
          </button>
        </div>
      </div>

      {loading || !k ? (
        <div
          style={{
            background: '#FFF',
            padding: '2.5rem',
            borderRadius: '1rem',
            textAlign: 'center',
            color: '#64748B',
            fontWeight: 600,
          }}
        >
          Chargement de vos chiffres réels...
        </div>
      ) : (
        <>
          {/* LES 4 GROS CHIFFRES CLAIRS */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <SimpleKpiCard
              title="1. Dépensé en pub Google"
              value={fmtEur(k.adSpendEur)}
              sub={
                k.clicks > 0
                  ? `${k.clicks} clics reçus sur Google (${fmtEur(k.cpcEur)} / clic)`
                  : 'Aucune dépense pub sur cette période'
              }
              badge="RÉEL GOOGLE ADS"
              badgeType="real"
              accentColor="#DC2626"
              icon={<Megaphone size={19} color="#DC2626" />}
            />

            <SimpleKpiCard
              title="2. Encaissé grâce à la pub"
              value={fmtEur(k.adsRevenueTTC)}
              sub={
                k.adsPaidCount > 0
                  ? `${k.adsPaidCount} client(s) payé(s) par CB${adsGainRatio !== null ? ` • ${adsGainRatio} € gagnés pour 1 € de pub` : ''}`
                  : 'Aucune réservation payée via la pub sur cette période'
              }
              badge="RÉEL STRIPE"
              badgeType="real"
              accentColor="#059669"
              icon={<CheckCircle2 size={19} color="#059669" />}
            />

            <SimpleKpiCard
              title="3. Encaissé hors pub (Gratuit)"
              value={fmtEur(k.organicRevenueTTC)}
              sub={`${k.organicPaidCount} client(s) via Google naturel / accès direct • Total général : ${fmtEur(k.revenueTTC)}`}
              badge="RÉEL STRIPE"
              badgeType="real"
              accentColor="#0091DA"
              icon={<Euro size={19} color="#0091DA" />}
            />

            <SimpleKpiCard
              title="4. Net réel en caisse (après Pub & Stripe)"
              value={fmtEur((k.netCollectedEur || k.revenueTTC - k.stripeFeesEur) - k.adSpendEur)}
              sub={`Soit ${fmtEur(k.revenueHT - k.stripeFeesEur - k.adSpendEur)} HT net (Viré Stripe : ${fmtEur(k.netCollectedEur || k.revenueTTC - k.stripeFeesEur)} − Pub : ${fmtEur(k.adSpendEur)})`}
              badge="100 % RÉEL"
              badgeType="real"
              accentColor="#059669"
              icon={<TrendingUp size={19} color="#059669" />}
            />
          </div>

          {/* BLOC D'ACTION TERRAIN : QUI RAPPELER AUJOURD'HUI ? */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #CBD5E1',
              borderRadius: '1rem',
              padding: '1.25rem 1.35rem',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginBottom: '0.9rem',
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.08rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  📞 Qui rappeler ? (Prospects chauds non finalisés)
                </h2>
                <p style={{ fontSize: '0.8rem', color: '#64748B', margin: '0.2rem 0 0 0' }}>
                  Les clients qui ont finalement payé quelques minutes plus tard et les spams robots sont retirés automatiquement.
                </p>
              </div>
              <Link
                href="/admin/google-ads"
                style={{
                  fontSize: '0.81rem',
                  fontWeight: 800,
                  color: '#0091DA',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  textDecoration: 'none',
                }}
              >
                Voir le détail Google Ads <ArrowRight size={14} />
              </Link>
            </div>

            {unpaidList.length === 0 && contactLeads.length === 0 ? (
              <div
                style={{
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '0.75rem',
                  padding: '0.9rem 1rem',
                  fontSize: '0.85rem',
                  color: '#475569',
                }}
              >
                ✅ Aucun prospect bloqué au paiement ni demande locale en attente de rappel en ce moment.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {unpaidList.map((u) => (
                  <div
                    key={u.id}
                    style={{
                      background: u.isFromAds ? '#FFFBEB' : '#F8FAFC',
                      border: u.isFromAds ? '1.5px solid #FCD34D' : '1px solid #E2E8F0',
                      borderRadius: '0.75rem',
                      padding: '0.8rem 1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ fontSize: '0.85rem', color: '#0F172A', lineHeight: 1.45 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '999px',
                            background: u.isFromAds ? '#FEF3C7' : '#E2E8F0',
                            color: u.isFromAds ? '#92400E' : '#334155',
                          }}
                        >
                          {u.isFromAds ? '🎯 Vient de Google Ads' : 'Panier en ligne non payé'}
                        </span>
                        <span style={{ fontSize: '0.76rem', color: '#64748B' }}>le {fmtDateShort(u.bookedAt)}</span>
                      </div>
                      <div style={{ marginTop: '0.2rem' }}>
                        <strong>{u.clientName}</strong>
                        {u.clientCity ? ` (${u.clientPostalCode || ''} ${u.clientCity})` : ''} —{' '}
                        <strong style={{ color: '#006BA6' }}>{fmtEur(u.amountQuotedTtc)} TTC</strong> • {u.serviceName}
                        {u.composition ? ` (${u.composition})` : ''}
                      </div>
                    </div>

                    {u.clientPhone ? (
                      <a
                        href={`tel:${u.clientPhone}`}
                        style={{
                          padding: '0.48rem 0.9rem',
                          borderRadius: '0.55rem',
                          background: '#059669',
                          color: '#FFFFFF',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                        }}
                      >
                        <Phone size={14} /> Appeler {u.clientPhone}
                      </a>
                    ) : (
                      <span style={{ fontSize: '0.78rem', color: '#64748B' }}>Pas de n° laissé</span>
                    )}
                  </div>
                ))}

                {contactLeads.map((l) => (
                  <div
                    key={l.id}
                    style={{
                      background: '#F0F9FF',
                      border: '1px solid #BAE6FD',
                      borderRadius: '0.75rem',
                      padding: '0.8rem 1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ fontSize: '0.84rem', color: '#0F172A', lineHeight: 1.45 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '999px',
                            background: '#E0F2FE',
                            color: '#0369A1',
                          }}
                        >
                          ✉️ Formulaire Contact / Devis
                        </span>
                        <span style={{ fontSize: '0.76rem', color: '#64748B' }}>le {fmtDateShort(l.createdAt)}</span>
                      </div>
                      <div style={{ marginTop: '0.2rem' }}>
                        <strong>{l.fullName}</strong>
                        {l.city ? ` (${l.city})` : ''}
                        {l.serviceType ? ` — ${l.serviceType}` : ''}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      {l.phone && (
                        <a
                          href={`tel:${l.phone}`}
                          style={{
                            padding: '0.48rem 0.9rem',
                            borderRadius: '0.55rem',
                            background: '#0091DA',
                            color: '#FFFFFF',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                          }}
                        >
                          <Phone size={14} /> {l.phone}
                        </a>
                      )}
                      <Link
                        href="/admin/leads"
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#0369A1',
                          textDecoration: 'underline',
                        }}
                      >
                        Ouvrir
                      </Link>
                    </div>
                  </div>
                ))}

                {Boolean(followUps?.spamFilteredCount && followUps.spamFilteredCount > 0) && (
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginTop: '0.15rem' }}>
                    🛡️ {followUps?.spamFilteredCount} message(s) robots ou hors département (Paris…) ont été masqués automatiquement de cette liste.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2 TABLEAUX SIMPLES : QU'EST-CE QUI SE VEND & DANS QUELLES VILLES ? */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.15rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.2rem' }}>
              <h3
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  color: '#0F172A',
                  margin: '0 0 0.85rem 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Wrench size={17} color="#0091DA" /> Prestations encaissées sur la période
              </h3>
              {data.breakdownByService.filter((s) => s.paidCount > 0).length === 0 ? (
                <div style={{ fontSize: '0.84rem', color: '#94A3B8' }}>Aucune vente payée sur cette période.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {data.breakdownByService
                    .filter((s) => s.paidCount > 0)
                    .map((s) => (
                      <div
                        key={s.serviceId}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '0.5rem 0',
                          borderBottom: '1px solid #F1F5F9',
                          fontSize: '0.85rem',
                        }}
                      >
                        <div>
                          <strong style={{ color: '#0F172A' }}>{s.name}</strong>
                          <span style={{ color: '#64748B', marginLeft: '0.4rem' }}>({s.paidCount} payée{s.paidCount > 1 ? 's' : ''})</span>
                        </div>
                        <strong style={{ color: '#059669' }}>{fmtEur(s.revenueTTC)}</strong>
                      </div>
                    ))}
                </div>
              )}
            </div>

            <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '1rem', padding: '1.2rem' }}>
              <h3
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  color: '#0F172A',
                  margin: '0 0 0.85rem 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <MapPin size={17} color="#0091DA" /> Villes d&apos;intervention payées (13)
              </h3>
              {data.breakdownByCity.length === 0 ? (
                <div style={{ fontSize: '0.84rem', color: '#94A3B8' }}>Aucune intervention payée sur cette période.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {data.breakdownByCity.map((c) => (
                    <div
                      key={c.city}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #F1F5F9',
                        fontSize: '0.85rem',
                      }}
                    >
                      <span style={{ fontWeight: 600, color: '#1E293B' }}>
                        {c.city} <span style={{ color: '#64748B', fontWeight: 400 }}>({c.paid} client{c.paid > 1 ? 's' : ''})</span>
                      </span>
                      <strong style={{ color: '#0F172A' }}>{fmtEur(c.revenueTTC)}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* TIROIR OPTIONNEL (FERMÉ PAR DÉFAUT) : FILTRES DÉTAILLÉS & DÉTAILS COMPTABLES */}
          <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '0.95rem', padding: '0.9rem 1.15rem' }}>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              style={{
                width: '100%',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontWeight: 700,
                fontSize: '0.85rem',
                color: '#475569',
              }}
            >
              <span>🔧 Détails comptables &amp; filtres avancés (HT, virements Stripe nets, heures terrain, dates libres)</span>
              {showAdvanced ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {showAdvanced && (
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #E2E8F0' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
                    gap: '0.8rem',
                    marginBottom: '1.15rem',
                  }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                      Du
                    </label>
                    <input
                      type="date"
                      value={from}
                      onChange={(e) => {
                        setPreset('custom');
                        setFrom(e.target.value);
                      }}
                      style={{ width: '100%', padding: '0.45rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                      Au
                    </label>
                    <input
                      type="date"
                      value={to}
                      onChange={(e) => {
                        setPreset('custom');
                        setTo(e.target.value);
                      }}
                      style={{ width: '100%', padding: '0.45rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                      Filtrer par prestation
                    </label>
                    <select
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      style={{ width: '100%', padding: '0.45rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF' }}
                    >
                      <option value="all">Toutes les prestations</option>
                      {data.filterOptions.services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.price} €)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                      Filtrer par commune
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      style={{ width: '100%', padding: '0.45rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF' }}
                    >
                      <option value="all">Toutes les communes</option>
                      {data.filterOptions.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.73rem', fontWeight: 700, color: '#64748B', marginBottom: '0.25rem' }}>
                      Filtrer par canal
                    </label>
                    <select
                      value={channel}
                      onChange={(e) => setChannel(e.target.value)}
                      style={{ width: '100%', padding: '0.45rem', borderRadius: '0.45rem', border: '1px solid #CBD5E1', background: '#FFF' }}
                    >
                      <option value="all">Tous les canaux</option>
                      <option value="google_ads">Google Ads (Payant)</option>
                      <option value="seo_organic">Google naturel (SEO)</option>
                      <option value="direct">Accès direct</option>
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.8rem',
                    fontSize: '0.82rem',
                  }}
                >
                  <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.75rem' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>CA Total HT (hors TVA 20%)</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', marginTop: '0.2rem' }}>{fmtEur(k.revenueHT)}</div>
                    <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Panier moyen réel : {fmtEur(k.avgBasketTTC)} TTC</div>
                  </div>
                  <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.75rem' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Net viré en banque par Stripe</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#059669', marginTop: '0.2rem' }}>{fmtEur(k.netCollectedEur)}</div>
                    <div style={{ color: '#64748B', fontSize: '0.75rem' }}>
                      Frais CB : -{fmtEur(k.stripeFeesEur)} • Remboursé : -{fmtEur(k.refundedTTC)}
                    </div>
                  </div>
                  <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.75rem' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Temps terrain &amp; trajets</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', marginTop: '0.2rem' }}>
                      {k.interventionHours} h sur place
                    </div>
                    <div style={{ color: '#64748B', fontSize: '0.75rem' }}>
                      {k.mobilizedHours} h avec trajets ({fmtEur(k.revenueHTPerMobilizedHour)} HT/h)
                    </div>
                  </div>
                  <div style={{ background: '#FFF', border: '1px solid #E2E8F0', borderRadius: '0.7rem', padding: '0.75rem' }}>
                    <div style={{ color: '#64748B', fontWeight: 700 }}>Avancement Objectif Période</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0091DA', marginTop: '0.2rem' }}>
                      {k.goalAchievementPct} %
                    </div>
                    <div style={{ color: '#64748B', fontSize: '0.75rem' }}>Cible période : {fmtEur(k.periodTargetTTC)} TTC</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function SimpleKpiCard({
  title,
  value,
  sub,
  badge,
  badgeType,
  accentColor,
  icon,
}: {
  title: string;
  value: string;
  sub: string;
  badge: string;
  badgeType: 'real' | 'estimate';
  accentColor: string;
  icon?: React.ReactNode;
}) {
  const badgeStyles =
    badgeType === 'real'
      ? { bg: '#ECFDF5', color: '#065F46', border: '#A7F3D0' }
      : { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' };

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: badgeType === 'estimate' ? '1.5px dashed #FCD34D' : '1px solid #E2E8F0',
        borderRadius: '0.95rem',
        padding: '1.15rem 1.2rem',
        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.5rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', lineHeight: 1.3 }}>{title}</span>
        <span
          style={{
            fontSize: '0.62rem',
            fontWeight: 800,
            padding: '0.14rem 0.45rem',
            borderRadius: '999px',
            background: badgeStyles.bg,
            color: badgeStyles.color,
            border: `1px solid ${badgeStyles.border}`,
            whiteSpace: 'nowrap',
          }}
        >
          {badge}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {icon}
        <span style={{ fontSize: '1.55rem', fontWeight: 900, color: accentColor, letterSpacing: '-0.02em' }}>
          {value}
        </span>
      </div>

      <div style={{ fontSize: '0.77rem', color: '#64748B', lineHeight: 1.4 }}>{sub}</div>
    </div>
  );
}
