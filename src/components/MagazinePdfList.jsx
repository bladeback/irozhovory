import React from 'react';
import { BookOpen } from 'lucide-react';

export default function MagazinePdfList({ issues }) {
  return (
    <div>
      <h2 className="section-title">
        <BookOpen size={24} /> Tištěný MAGAZÍN
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '800px' }}>
        Zde najdete archiv tištěných regionálních magazínů. Kliknutím na magazín otevřete listovací čtečku.
      </p>

      <div className="pdf-grid">
        {issues.map(iss => (
          <a key={iss.id} href={`#casopis-${iss.id}-strana-1`} className="pdf-card" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
            <div className="pdf-cover-wrapper">
              <img src={iss.coverImage} alt={iss.title} className="pdf-cover-img" />
            </div>
            <div className="pdf-info">
              <h3 className="pdf-title">{iss.title}</h3>
              <span className="pdf-date">{iss.publishDate}</span>
              <button className="listen-action-btn" style={{ fontSize: '13px', padding: '8px 16px', marginTop: '8px', width: '100%', justifyContent: 'center', border: 'none', cursor: 'pointer' }}>
                Otevřít čtečku <BookOpen size={14} />
              </button>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
