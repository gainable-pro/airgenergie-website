'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Échec de l’authentification.');
        setLoading(false);
        return;
      }
      router.replace(nextPath.startsWith('/admin') && nextPath !== '/admin/login' ? nextPath : '/admin');
      router.refresh();
    } catch {
      setError('Erreur réseau lors de la connexion.');
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0F172A 0%, #0C2D48 55%, #006BA6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          background: '#FFFFFF',
          borderRadius: '1.25rem',
          padding: '2.5rem 2.25rem',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
              boxShadow: '0 10px 20px rgba(0, 145, 218, 0.25)',
            }}
          >
            <ShieldCheck size={28} />
          </div>
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#0091DA',
              marginBottom: '0.25rem',
            }}
          >
            Air G Énergie SARL
          </div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
            Acquisition Manager
          </h1>
          <p style={{ fontSize: '0.86rem', color: '#64748B', margin: '0.4rem 0 0 0' }}>
            Accès administrateur sécurisé — Pilotage &amp; Rentabilité
          </p>
        </div>

        {error && (
          <div
            style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#991B1B',
              borderRadius: '0.75rem',
              padding: '0.75rem 1rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1.25rem',
            }}
          >
            <AlertCircle size={17} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div>
            <label
              htmlFor="admin-email"
              style={{ display: 'block', fontSize: '0.83rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}
            >
              Adresse e-mail administrateur
            </label>
            <div style={{ position: 'relative' }}>
              <Mail
                size={17}
                style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}
              />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder="identifiant@domaine.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem 0.75rem 2.6rem',
                  borderRadius: '0.65rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.95rem',
                  color: '#0F172A',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              style={{ display: 'block', fontSize: '0.83rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}
            >
              Mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <Lock
                size={17}
                style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}
              />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem 0.75rem 2.6rem',
                  borderRadius: '0.65rem',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.95rem',
                  color: '#0F172A',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '0.5rem',
              width: '100%',
              padding: '0.85rem 1.2rem',
              borderRadius: '0.65rem',
              border: 'none',
              background: loading ? '#94A3B8' : 'linear-gradient(135deg, #0091DA 0%, #006BA6 100%)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.96rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 8px 18px rgba(0, 145, 218, 0.25)',
            }}
          >
            {loading ? 'Vérification sécurisée...' : 'Se connecter à Acquisition Manager'}
            {!loading && <ArrowRight size={17} />}
          </button>
        </form>

        <div
          style={{
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '1px solid #F1F5F9',
            textAlign: 'center',
            fontSize: '0.75rem',
            color: '#94A3B8',
          }}
        >
          Session protégée par cookies HTTP-only &amp; Row Level Security Supabase
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0F172A' }} />}>
      <LoginForm />
    </Suspense>
  );
}
