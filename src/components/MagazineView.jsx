import React from 'react';
import { Search, User, Calendar, Headphones, ArrowRight, BookOpen } from 'lucide-react';

export default function MagazineView({ 
  searchQuery, 
  setSearchQuery, 
  filteredArticles, 
  selectedCategory, 
  setSelectedCategory, 
  categoriesList, 
  getBannersByPosition, 
  setActiveTab 
}) {
  return (
    <div className="magazine-layout">
      <div className="magazine-main-col">
        <div className="promo-widget" style={{ marginBottom: '24px', padding: '12px 20px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
          <Search size={20} className="text-muted" />
          <input 
            type="text" 
            placeholder="Vyhledat rozhovory, osobnosti, firmy..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--text-primary)' }}
          />
        </div>

        {searchQuery === '' && selectedCategory === 'Vše' && filteredArticles.length >= 3 && (
          <div className="hero-grid">
            <a href={`#rozhovor-${filteredArticles[0].id}`} className="hero-main" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src={filteredArticles[0].image} alt={filteredArticles[0].title} className="hero-main-img" />
              <div className="hero-main-overlay">
                <span className="badge">{filteredArticles[0].category}</span>
                <h2 className="hero-main-title">{filteredArticles[0].title}</h2>
                <div className="hero-main-meta">
                  <span>Od {filteredArticles[0].author}</span>
                  <span>•</span>
                  <span>{filteredArticles[0].date}</span>
                  {filteredArticles[0].audioUrl && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cyan)' }}>
                      <Headphones size={14} /> Poslech ({filteredArticles[0].audioDuration})
                    </span>
                  )}
                </div>
              </div>
            </a>

            <div className="hero-sub-list">
              {filteredArticles.slice(1, 3).map(art => (
                <a key={art.id} href={`#rozhovor-${art.id}`} className="hero-sub-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textDecoration: 'none', color: 'inherit' }}>
                  <div>
                    <span className="badge" style={{ background: 'var(--border-color)', color: 'var(--text-primary)' }}>{art.category}</span>
                    <h3 className="hero-sub-title">{art.title}</h3>
                  </div>
                  <div className="card-meta">
                    <span>{art.author}</span>
                    <span>{art.date}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        <h2 className="section-title">
          {selectedCategory !== 'Vše' ? `Kategorie: ${selectedCategory}` : searchQuery !== '' ? 'Výsledky vyhledávání' : 'Nejnovější rozhovory'}
        </h2>

        {filteredArticles.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
            Žádné rozhovory neodpovídají vybraným kritériím.
          </div>
        ) : (
          <div className="articles-grid">
            {(searchQuery === '' && selectedCategory === 'Vše' && filteredArticles.length >= 3 
              ? filteredArticles.slice(3) 
              : filteredArticles
            ).map(art => (
              <a key={art.id} href={`#rozhovor-${art.id}`} className="article-card" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
                <div className="card-img-wrapper">
                  <img src={art.image} alt={art.title} className="card-img" />
                  <span className="badge" style={{ position: 'absolute', top: '12px', left: '12px', zIndex: '2' }}>{art.category}</span>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{art.title}</h3>
                  <p className="card-excerpt" dangerouslySetInnerHTML={{ __html: art.excerpt }} />
                  <div className="card-meta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <User size={12} /> {art.author}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} /> {art.date}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="sidebar">
        {getBannersByPosition('sidebar-left').map(b => (
          <div key={b.id} className="promo-widget">
            <span className="promo-label">Doporučujeme / Reklama</span>
            <a href={b.targetUrl} target="_blank" rel="noopener noreferrer" className="promo-banner-link">
              <img src={b.imageUrl} alt={b.name} className="promo-banner-img" />
            </a>
          </div>
        ))}

        <div className="promo-widget" style={{ background: 'var(--brand-gradient)', color: '#ffffff', border: 'none' }}>
          <span className="promo-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Tištěná verze</span>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', marginBottom: '12px' }}>Stáhněte si tištěný Magazín</h3>
          <p style={{ fontSize: '13px', marginBottom: '16px', opacity: '0.9' }}>Exkluzivní rozhovory a lokální reportáže přímo ve vašem prohlížeči v naší 3D listovací čtečce.</p>
          <button 
            className="listen-action-btn" 
            style={{ background: '#ffffff', color: 'var(--brand-color)', width: '100%', justifyContent: 'center', border: 'none' }}
            onClick={() => setActiveTab('pdf')}
          >
            Listovat časopisem <ArrowRight size={16} />
          </button>
        </div>

        {getBannersByPosition('sidebar-right').map(b => (
          <div key={b.id} className="promo-widget">
            <span className="promo-label">Doporučujeme / Reklama</span>
            <a href={b.targetUrl} target="_blank" rel="noopener noreferrer" className="promo-banner-link">
              <img src={b.imageUrl} alt={b.name} className="promo-banner-img" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
