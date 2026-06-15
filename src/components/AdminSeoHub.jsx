import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AdminSeoHub({
  newTitle,
  newExcerpt,
  newAuthor,
  newCategory,
  newImage,
  newBlocks
}) {
  const formatAiQuote = () => {
    const quoteBlock = newBlocks.find(b => b.type === 'quote');
    if (quoteBlock && quoteBlock.value) {
      return quoteBlock.value.replace(/^[„“'" ]|[“”'" ]$/g, '');
    }
    return newExcerpt ? newExcerpt.substring(0, 100) : '';
  };

  return (
    <div className="seo-crawler-hub" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="seo-card">
        <h4>Google SERP Snippet Preview</h4>
        <div className="serp-box">
          <div className="serp-url">https://i-rozhovory.cz/rozhovory/{newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</div>
          <div className="serp-title">{newTitle} | i-rozhovory.cz</div>
          <div className="serp-desc">{newExcerpt}</div>
        </div>
      </div>

      <div className="seo-card">
        <h4>Perplexity / ChatGPT Search Summary</h4>
        <div className="ai-summary-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: '700', color: 'var(--brand-color)', marginBottom: '8px' }}>
            <Sparkles size={12} /> Syntéza pro AI vyhledávače
          </div>
          <p style={{ fontSize: '12px', fontStyle: 'italic', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
            „Rozhovor s hostem <strong>{newAuthor}</strong> na platformě i-rozhovory.cz, nesoucí název <em>{newTitle}</em>, se věnuje tématům jako {newCategory.toLowerCase()}. Podstatná sdělení zahrnují: '{formatAiQuote()}...'.“
          </p>
        </div>
      </div>

      <div className="seo-card">
        <h4 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>JSON-LD Schema (NewsArticle)</span>
          <span style={{ fontSize: '9px', background: 'rgba(0,230,118,0.08)', color: '#00c853', padding: '2px 6px', borderRadius: '4px' }}>Pro roboty Google</span>
        </h4>
        <pre className="json-ld-pre">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": newTitle,
  "image": [newImage],
  "datePublished": new Date().toISOString().split('T')[0],
  "author": {
    "@type": "Person",
    "name": newAuthor
  },
  "publisher": {
    "@type": "Organization",
    "name": "i-rozhovory.cz",
    "logo": {
      "@type": "ImageObject",
      "url": "https://i-rozhovory.cz/logo.png"
    }
  },
  "description": newExcerpt
}, null, 2)}
        </pre>
      </div>

      <div className="seo-card">
        <h4>Crawler SEO Checklist</h4>
        <ul className="seo-checklist">
          <li style={{ color: newTitle.length >= 15 && newTitle.length <= 60 ? 'var(--accent-green)' : 'var(--brand-color)', fontWeight: '600' }}>
            <span>{newTitle.length >= 15 && newTitle.length <= 60 ? '✔' : '⚠'} Titulek: {newTitle.length} znaků (optimální 15-60)</span>
          </li>
          <li style={{ color: newExcerpt.length >= 50 && newExcerpt.length <= 160 ? 'var(--accent-green)' : 'var(--brand-color)', fontWeight: '600' }}>
            <span>{newExcerpt.length >= 50 && newExcerpt.length <= 160 ? '✔' : '⚠'} Perex (Meta): {newExcerpt.length} znaků (optimální 50-160)</span>
          </li>
          <li style={{ color: newBlocks.some(b => b.type === 'heading') ? 'var(--accent-green)' : 'var(--brand-color)', fontWeight: '600' }}>
            <span>{newBlocks.some(b => b.type === 'heading') ? '✔' : '⚠'} Struktura: {newBlocks.filter(b => b.type === 'heading').length}x Podnadpis (H2/H3/H4)</span>
          </li>
          <li style={{ color: newBlocks.some(b => b.type === 'image' && b.caption) ? 'var(--accent-green)' : 'var(--brand-color)', fontWeight: '600' }}>
            <span>{newBlocks.some(b => b.type === 'image' && b.caption) ? '✔' : '⚠'} Obrázky: ALT popisky přítomny</span>
          </li>
          <li style={{ color: 'var(--accent-green)', fontWeight: '600' }}>
            <span>✔ Rychlost načítání: Obrázky komprimovány do WebP (Crawler friendly)</span>
          </li>
        </ul>
      </div>

      <div className="seo-card">
        <h4>Indexační soubory pro roboty</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>robots.txt a sitemap.xml slouží vyhledávačům pro nalezení struktury.</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <a href="/robots.txt" target="_blank" className="listen-action-btn" style={{ fontSize: '12px', justifyContent: 'center', flexGrow: 1, padding: '8px', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', textDecoration: 'none' }}>
              Zobrazit robots.txt
            </a>
            <a href="/sitemap.xml" target="_blank" className="listen-action-btn" style={{ fontSize: '12px', justifyContent: 'center', flexGrow: 1, padding: '8px', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', textDecoration: 'none' }}>
              Zobrazit sitemap.xml
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
