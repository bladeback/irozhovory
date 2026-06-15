import React from 'react';

export default function AdminAdsManager({ 
  selectedAdZone, setSelectedAdZone, 
  editAdName, setEditAdName, 
  editAdImg, setEditAdImg, 
  editAdTarget, setEditAdTarget, 
  handleUpdateAd, handleToggleAdActive, 
  banners, activeAd 
}) {
  return (
    <div className="promo-zone-visual-map">
      {/* LEFT PANEL: WIREFRAME */}
      <div className="promo-map-wireframe">
        <h4 style={{ fontWeight: '700', fontSize: '14px', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Schéma rozvržení webu</h4>
        
        <div 
          className={`promo-wire-top ${selectedAdZone === 'top-header' ? 'selected' : ''}`}
          onClick={() => setSelectedAdZone('top-header')}
        >
          Zóna: Horní Megabanner (970x90)
          {banners.find(b => b.position === 'top-header')?.active && <span style={{ color: 'var(--accent-green)', marginLeft: '8px' }}>● Aktivní</span>}
        </div>

        <div className="promo-wire-body">
          <div 
            className={`promo-wire-sidebar ${selectedAdZone === 'sidebar-left' ? 'selected' : ''}`}
            onClick={() => setSelectedAdZone('sidebar-left')}
          >
            Zóna: Levý Sidebar (300x600)
            {banners.find(b => b.position === 'sidebar-left')?.active && <span style={{ color: 'var(--accent-green)', marginTop: '4px' }}>●</span>}
          </div>

          <div className="promo-wire-content">
            <span style={{ fontWeight: '700', marginBottom: '8px' }}>Obsahová část webu</span>
            <span>(Články, kategorie, rozhovory)</span>

            <div 
              className={`promo-wire-inline ${selectedAdZone === 'in-article' ? 'selected' : ''}`}
              onClick={() => setSelectedAdZone('in-article')}
            >
              Zóna: Reklama uvnitř článku
              {banners.find(b => b.position === 'in-article')?.active && <span style={{ color: 'var(--accent-green)', marginLeft: '8px' }}>●</span>}
            </div>
          </div>

          <div 
            className={`promo-wire-sidebar ${selectedAdZone === 'sidebar-right' ? 'selected' : ''}`}
            onClick={() => setSelectedAdZone('sidebar-right')}
          >
            Zóna: Pravý Sidebar (300x600)
            {banners.find(b => b.position === 'sidebar-right')?.active && <span style={{ color: 'var(--accent-green)', marginTop: '4px' }}>●</span>}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: FORM */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <form onSubmit={handleUpdateAd} className="admin-card">
          <h3 className="form-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Editace zóny: <strong>{selectedAdZone}</strong></span>
            {activeAd.active && (
              <span style={{ fontSize: '11px', background: 'rgba(0,230,118,0.1)', color: '#00c853', padding: '4px 8px', borderRadius: '4px' }}>V provozu</span>
            )}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            <div className="form-group">
              <label>Název kampaně*</label>
              <input 
                type="text" 
                className="input-field" 
                value={editAdName} 
                onChange={(e) => setEditAdName(e.target.value)}
                placeholder="Zadejte název..."
                required 
              />
            </div>
            <div className="form-group">
              <label>URL cílového odkazu (Proklik)*</label>
              <input 
                type="text" 
                className="input-field" 
                value={editAdTarget} 
                onChange={(e) => setEditAdTarget(e.target.value)}
                placeholder="https://..."
                required 
              />
            </div>
            <div className="form-group">
              <label>Obrázek banneru (URL)*</label>
              <input 
                type="text" 
                className="input-field" 
                value={editAdImg} 
                onChange={(e) => setEditAdImg(e.target.value)}
                placeholder="https://..."
                required 
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="submit" className="submit-btn" style={{ flexGrow: 1 }}>Uložit kampaň</button>
            {activeAd.imageUrl && (
              <button 
                type="button" 
                onClick={handleToggleAdActive} 
                className="submit-btn" 
                style={{ background: activeAd.active ? 'var(--brand-color)' : 'var(--accent-green)', color: '#ffffff', flexGrow: 1 }}
              >
                {activeAd.active ? 'Pozastavit' : 'Spustit'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
