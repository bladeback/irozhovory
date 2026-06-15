import React, { useState } from 'react';
import { X, Play, Pause, Link, Check } from 'lucide-react';

// Custom inline SVG icons for brands (since lucide-react removed them in newer versions)
const FacebookIcon = ({ size = 14, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = ({ size = 14, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = ({ size = 14, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ size = 14, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function ArticleModal({ 
  selectedArticle, 
  setSelectedArticle, 
  getArticleRenderedBlocks, 
  activeAudio, 
  isPlaying, 
  handlePlayAudio 
}) {
  const [copied, setCopied] = useState(false);

  if (!selectedArticle) return null;

  const shareUrl = `${window.location.origin}${window.location.pathname}#rozhovor-${selectedArticle.id}`;
  const shareTitle = selectedArticle.title;

  const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const liShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const twShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`;
  const igShareUrl = `https://www.instagram.com/`;

  const handleCopyLink = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <a 
          href="#" 
          className="close-btn" 
          onClick={(e) => { e.preventDefault(); setSelectedArticle(null); }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <X size={20} />
        </a>
        
        <div className="detail-img-wrapper">
          <img src={selectedArticle.image} alt={selectedArticle.title} className="detail-img" />
          <div className="detail-overlay">
            <div className="detail-header">
              <span className="badge">{selectedArticle.category}</span>
              <h1 className="detail-title">{selectedArticle.title}</h1>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-meta-row">
            <div className="detail-author-box">
              <div className="author-avatar">{selectedArticle.author.substring(0, 2).toUpperCase()}</div>
              <div>
                <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{selectedArticle.author}</div>
                <div style={{ fontSize: '12px' }}>Publikováno {selectedArticle.date} o {selectedArticle.time}</div>
              </div>
            </div>
            {selectedArticle.audioUrl && (
              <button className="listen-action-btn" onClick={() => handlePlayAudio(selectedArticle)}>
                {activeAudio?.id === selectedArticle.id && isPlaying ? <Pause size={16} /> : <Play size={16} />}
                {activeAudio?.id === selectedArticle.id && isPlaying ? "Pozastavit poslech" : `Poslechnout článek (${selectedArticle.audioDuration})`}
              </button>
            )}
          </div>

          <div className="detail-text">
            <p 
              style={{ fontWeight: '600', color: 'var(--text-secondary)', borderLeft: '4px solid var(--brand-color)', paddingLeft: '16px', marginBottom: '28px', fontSize: '20px', lineHeight: '1.7' }}
              dangerouslySetInnerHTML={{ __html: selectedArticle.excerpt }}
            />

            {getArticleRenderedBlocks(selectedArticle).map(block => (
              <div key={block.id} style={{ marginBottom: '20px' }}>
                {block.type === 'paragraph' && (
                  <p style={{ fontSize: '18px', lineHeight: '1.8', color: 'var(--text-primary)', marginBottom: '16px' }} dangerouslySetInnerHTML={{ __html: block.value }} />
                )}
                {block.type === 'heading' && (
                  React.createElement(block.level || 'h3', {
                     style: { fontFamily: 'var(--font-serif)', fontSize: block.level === 'h2' ? '26px' : block.level === 'h4' ? '18px' : '22px', fontWeight: '700', marginTop: '32px', marginBottom: '16px', color: 'var(--brand-color)' },
                     dangerouslySetInnerHTML: { __html: block.value }
                  })
                )}
                {block.type === 'quote' && (
                  <div style={{ borderLeft: '4px solid var(--brand-color)', paddingLeft: '20px', fontStyle: 'italic', margin: '24px 0', color: 'var(--text-secondary)' }}>
                    <p style={{ fontSize: '20px', lineHeight: '1.7', marginBottom: '8px' }} dangerouslySetInnerHTML={{ __html: block.value }} />
                    {block.caption && <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>— {block.caption}</span>}
                  </div>
                )}
                {block.type === 'image' && block.value && (
                  <div style={{ textAlign: block.alignment || 'center', margin: '28px 0' }}>
                    <img src={block.value} alt={block.caption} style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: 'var(--shadow-md)', maxHeight: '450px', objectFit: 'cover' }} />
                    {block.caption && <div style={{ fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '8px' }}>{block.caption}</div>}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Social Sharing Section */}
          <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '40px', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '1px' }}>Sdílet rozhovor</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a 
                href={fbShareUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-link-btn"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', border: '1px solid var(--border-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                <FacebookIcon size={14} /> Facebook
              </a>
              <a 
                href={liShareUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-link-btn"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', border: '1px solid var(--border-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                <LinkedinIcon size={14} /> LinkedIn
              </a>
              <a 
                href={twShareUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-link-btn"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', border: '1px solid var(--border-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                <TwitterIcon size={14} /> Twitter / X
              </a>
              <a 
                href={igShareUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-link-btn"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', border: '1px solid var(--border-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                <InstagramIcon size={14} /> Instagram
              </a>
              <button 
                onClick={handleCopyLink}
                className="share-link-btn"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '30px', border: `1px solid ${copied ? 'var(--accent-green)' : 'var(--border-color)'}`, fontSize: '13px', fontWeight: '600', color: copied ? 'var(--accent-green)' : 'var(--text-secondary)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all 0.2s ease' }}
              >
                {copied ? <Check size={14} /> : <Link size={14} />} {copied ? "Odkaz zkopírován!" : "Kopírovat odkaz"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
