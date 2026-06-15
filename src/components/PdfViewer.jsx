import React from 'react';
import { Search, ArrowDown, Megaphone, X, ChevronLeft, ChevronRight, BookOpen, ExternalLink } from 'lucide-react';

export default function PdfViewer({ 
  activeIssue, 
  setActiveIssue, 
  currentIssuePage, 
  setCurrentIssuePage, 
  issueSearchQuery, 
  setIssueSearchQuery, 
  handlePrevPage, 
  handleNextPage, 
  handleShareIssuePage, 
  flipDirection, 
  articles, 
  matchingIssuePages 
}) {
  if (!activeIssue) return null;

  return (
    <div className="pdf-viewer-overlay">
      <div className="pdf-viewer-header">
        <div className="pdf-viewer-title">{activeIssue.title}</div>
        
        <div className="pdf-viewer-controls" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', background: '#1c1936', padding: '6px 12px', borderRadius: '4px' }}>
            <Search size={16} className="text-muted" style={{ marginRight: '6px' }} />
            <input 
              type="text" 
              placeholder="Hledat v časopise..." 
              value={issueSearchQuery}
              onChange={(e) => {
                setIssueSearchQuery(e.target.value);
                setCurrentIssuePage(0);
              }}
              style={{ border: 'none', background: 'transparent', outline: 'none', color: '#ffffff', fontSize: '13px', width: '130px' }}
            />
          </div>

          <a 
            href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" 
            download={`I-Rozhovory-${activeIssue.title.replace(/\s+/g, '-')}.pdf`}
            className="viewer-btn" 
            title="Stáhnout celé vydání v PDF"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', background: '#1c1936', padding: '6px 12px', borderRadius: '4px', fontSize: '13px', textDecoration: 'none' }}
          >
            <ArrowDown size={14} /> Stáhnout
          </a>

          <button 
            className="viewer-btn" 
            onClick={handleShareIssuePage}
            title="Sdílet tuto konkrétní stranu"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', background: '#1c1936', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '13px', cursor: 'pointer' }}
          >
            <Megaphone size={14} /> Sdílet stranu
          </button>

          <span style={{ fontSize: '14px', margin: '0 8px' }}>
            Strana {currentIssuePage + 1} z {activeIssue.pages.length}
          </span>

          <a href="#" className="viewer-btn close" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', background: 'var(--brand-color)', padding: '6px 12px', borderRadius: '4px', fontSize: '13px', textDecoration: 'none' }}>
            Zavřít čtečku <X size={16} />
          </a>
        </div>
      </div>

      <div className="pdf-viewer-body">
        {currentIssuePage > 0 && (
          <button className="page-nav-arrow prev" onClick={handlePrevPage}>
            <ChevronLeft size={24} />
          </button>
        )}

        <div className={`book-container ${flipDirection ? `flipping-${flipDirection}` : ''}`}>
          {activeIssue.pages[currentIssuePage].type === 'cover' ? (
            <div 
              className="book-page cover-page" 
              style={{ background: activeIssue.pages[currentIssuePage].bg }}
            >
              <h1 style={{ fontSize: '38px', fontWeight: '900', marginBottom: '20px' }}>
                {activeIssue.pages[currentIssuePage].title}
              </h1>
              <p style={{ whiteSpace: 'pre-line', opacity: 0.9 }}>
                {activeIssue.pages[currentIssuePage].content}
              </p>
              <span className="page-number-footer" style={{ color: 'rgba(255,255,255,0.5)' }}>Obálka</span>
            </div>
          ) : (
            <>
              <div className="book-page">
                <h3 className="page-title">{activeIssue.pages[currentIssuePage].title}</h3>
                <p className="page-content">{activeIssue.pages[currentIssuePage].content}</p>
                
                {activeIssue.pages[currentIssuePage].hotspotArticleId && (
                  <a 
                    href={`#rozhovor-${activeIssue.pages[currentIssuePage].hotspotArticleId}`}
                    style={{ marginTop: '24px', padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}
                  >
                    <div>
                      <div style={{ fontSize: '11px', color: 'var(--brand-color)', fontWeight: '700', textTransform: 'uppercase' }}>Související rozhovor na webu</div>
                      <div style={{ fontSize: '13px', fontWeight: '600' }}>{articles.find(a => a.id === activeIssue.pages[currentIssuePage].hotspotArticleId)?.title}</div>
                    </div>
                    <ExternalLink size={16} className="text-primary" />
                  </a>
                )}

                <span className="page-number-footer">Strana {currentIssuePage + 1}</span>
              </div>

              <div className="book-page">
                {currentIssuePage + 1 < activeIssue.pages.length ? (
                  <>
                    <h3 className="page-title">{activeIssue.pages[currentIssuePage + 1].title}</h3>
                    <p className="page-content">{activeIssue.pages[currentIssuePage + 1].content}</p>
                    
                    {activeIssue.pages[currentIssuePage + 1].hotspotArticleId && (
                      <a 
                        href={`#rozhovor-${activeIssue.pages[currentIssuePage + 1].hotspotArticleId}`}
                        style={{ marginTop: '24px', padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}
                      >
                        <div>
                          <div style={{ fontSize: '11px', color: 'var(--brand-color)', fontWeight: '700', textTransform: 'uppercase' }}>Související rozhovor na webu</div>
                          <div style={{ fontSize: '13px', fontWeight: '600' }}>{articles.find(a => a.id === activeIssue.pages[currentIssuePage + 1].hotspotArticleId)?.title}</div>
                        </div>
                        <ExternalLink size={16} className="text-primary" />
                      </a>
                    )}

                    <span className="page-number-footer">Strana {currentIssuePage + 2}</span>
                  </>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-muted)' }}>
                    <BookOpen size={48} style={{ marginBottom: '12px' }} />
                    <span>Konec časopisu</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {currentIssuePage + (activeIssue.pages[currentIssuePage].type === 'cover' ? 1 : 2) < activeIssue.pages.length && (
          <button className="page-nav-arrow next" onClick={handleNextPage}>
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      <div className="pdf-viewer-footer">
        {issueSearchQuery !== '' ? (
          <div style={{ color: '#00f0ff', fontSize: '13px' }}>
            {matchingIssuePages.length > 0 
              ? `Klíčové slovo nalezeno na ${matchingIssuePages.length} stranách.` 
              : 'Slovo nebylo v časopise nalezeno.'}
          </div>
        ) : (
          <span>Vyhledávejte text, klikejte na interaktivní odkazy a čtěte bez omezení.</span>
        )}
      </div>
    </div>
  );
}
