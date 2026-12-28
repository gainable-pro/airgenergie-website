'use client';

import React from 'react';

export default function AdminCrmBilanComptaPage() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#F1F5F9' }}>
      <iframe
        src="/api/admin/crm-bilan-compta/asset/index.html"
        title="CRM Bilan Compta 360° — Air G Énergie"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
      />
    </div>
  );
}
