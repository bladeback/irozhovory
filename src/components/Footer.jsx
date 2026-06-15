import React from 'react';

export default function Footer() {
  return (
    <footer style={{ marginTop: 'auto', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', padding: '24px 0', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>© 2026 i-rozhovory.cz. Všechna práva vyhrazena.</span>
        <span>Rozhovory s lidmi, kteří mění svět kolem nás.</span>
      </div>
    </footer>
  );
}
