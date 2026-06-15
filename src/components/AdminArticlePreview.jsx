import React from 'react';
import { Laptop, Smartphone } from 'lucide-react';

export default function AdminArticlePreview({
  previewDevice,
  setPreviewDevice,
  newCategory,
  newTitle,
  newAuthor,
  newImage,
  newExcerpt,
  newBlocks
}) {
  return (
    <>
      <div className="preview-device-toggle">
        <button 
          type="button" 
          className={`preview-toggle-btn ${previewDevice === 'desktop' ? 'active' : ''}`}
          onClick={() => setPreviewDevice('desktop')}
        >
          <Laptop size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Desktop
        </button>
        <button 
          type="button" 
          className={`preview-toggle-btn ${previewDevice === 'mobile' ? 'active' : ''}`}
          onClick={() => setPreviewDevice('mobile')}
        >
          <Smartphone size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Mobil
        </button>
      </div>

      <div className="device-viewport-container">
        <div className={previewDevice === 'mobile' ? 'preview-device-mobile' : 'preview-device-desktop'}>
          <div style={{ marginBottom: '20px' }}>
            <span className="badge" style={{ fontSize: '10px', padding: '3px 8px' }}>{newCategory}</span>
            <h1 style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: previewDevice === 'mobile' ? '20px' : '28px', 
              fontWeight: '800', 
              lineHeight: '1.3', 
              marginTop: '8px', 
              color: 'var(--text-primary)' 
            }}>{newTitle}</h1>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>Od {newAuthor} • Právě teď</div>
          </div>
          
          {newImage && (
            <img src={newImage} alt="Cover" style={{ width: '100%', height: previewDevice === 'mobile' ? '140px' : '220px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }} />
          )}
          
          <p style={{ 
            fontWeight: '500', 
            fontSize: '14px', 
            color: 'var(--text-secondary)', 
            borderLeft: '3px solid var(--brand-color)', 
            paddingLeft: '12px', 
            marginBottom: '24px' 
          }} dangerouslySetInnerHTML={{ __html: newExcerpt }} />

          <div style={{ fontSize: '14px', lineHeight: '1.7', color: 'var(--text-primary)' }}>
            {newBlocks.map(block => (
              <div key={block.id} style={{ marginBottom: '16px' }}>
                {block.type === 'paragraph' && <p dangerouslySetInnerHTML={{ __html: block.value }} />}
                
                {block.type === 'heading' && (
                  React.createElement(block.level || 'h3', {
                    style: { 
                      fontFamily: 'var(--font-serif)', 
                      fontSize: block.level === 'h2' ? '20px' : block.level === 'h4' ? '14px' : '17px', 
                      fontWeight: '700', 
                      marginTop: '24px', 
                      color: 'var(--brand-color)' 
                    },
                    dangerouslySetInnerHTML: { __html: block.value }
                  })
                )}
                
                {block.type === 'quote' && (
                  <div style={{ borderLeft: '3px solid var(--brand-color)', paddingLeft: '14px', fontStyle: 'italic', margin: '16px 0', color: 'var(--text-secondary)' }}>
                    <p style={{ fontSize: '15px' }} dangerouslySetInnerHTML={{ __html: block.value }} />
                    {block.caption && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>— {block.caption}</span>}
                  </div>
                )}
                
                {block.type === 'image' && block.value && (
                  <div style={{ textAlign: block.alignment || 'center', margin: '20px 0' }}>
                    <img src={block.value} alt={block.caption || ''} style={{ width: '100%', borderRadius: '4px', maxHeight: '160px', objectFit: 'cover' }} />
                    {block.caption && <div style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '4px' }}>{block.caption}</div>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
