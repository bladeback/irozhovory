import React from 'react';
import { BookOpen, Plus, Trash2, ArrowLeft, ArrowRight, Check } from 'lucide-react';

export default function AdminPdfManager({ 
  issues, 
  selectedIssueForEdit, setSelectedIssueForEdit, 
  editingPageNo, setEditingPageNo, 
  editPageTitle, setEditPageTitle, 
  editPageContent, setEditPageContent, 
  editPageHotspot, setEditPageHotspot, 
  startEditPage, handleSavePageDetails, handleMovePage, handleDeletePage, handleAddBlankPage, 
  articles, activeIssueForEdit 
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="admin-card">
        <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '8px', display: 'block' }}>Vyberte číslo časopisu pro úpravu</label>
        <select 
          className="input-field" 
          value={selectedIssueForEdit || ''}
          onChange={(e) => setSelectedIssueForEdit(parseInt(e.target.value))}
        >
          {issues.map(iss => (
            <option key={iss.id} value={iss.id}>{iss.title} ({iss.publishDate})</option>
          ))}
        </select>
      </div>

      {activeIssueForEdit && (
        <div className="pdf-pages-editor-grid" style={{ display: 'grid', gridTemplateColumns: editingPageNo !== null ? '1.5fr 1fr' : '1fr', gap: '24px' }}>
          <div className="admin-card">
            <h3 className="form-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span>Pořadí a indexace stránek</span>
              <button type="button" className="add-block-btn" onClick={handleAddBlankPage} style={{ border: 'none', background: 'var(--brand-gradient)', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: '8px 14px', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>
                <Plus size={14} /> Přidat prázdnou stránku
              </button>
            </h3>

            <div className="pdf-pages-admin-grid">
              {activeIssueForEdit.pages.map(page => (
                <div 
                  key={page.pageNo} 
                  className={`pdf-page-admin-card ${page.type === 'cover' ? 'cover' : ''} ${editingPageNo === page.pageNo ? 'active' : ''}`}
                >
                  <div className="pdf-page-preview-box" style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '12px' }}>
                    <span style={{ position: 'absolute', top: '8px', left: '8px', background: page.type === 'cover' ? 'var(--brand-gradient)' : 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: page.type === 'cover' ? '#ffffff' : 'var(--text-primary)', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>
                      Strana {page.pageNo}
                    </span>
                    <div style={{ fontWeight: '700', fontSize: '13px', textAlign: 'center', marginTop: '12px', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: '1.4' }}>
                      {page.title}
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px', textTransform: 'uppercase', fontWeight: '700' }}>
                      Typ: {page.type}
                    </div>
                  </div>
                  
                  <div className="page-actions-row">
                    <button type="button" className="action-icon-btn" style={{ fontSize: '11px', fontWeight: '600', width: 'auto', height: '28px', borderRadius: '4px', padding: '0 8px' }} onClick={() => startEditPage(page)} title="Upravit data">
                      Upravit
                    </button>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button type="button" className="action-icon-btn" style={{ width: '28px', height: '28px' }} disabled={page.pageNo === 1} onClick={() => handleMovePage(page.pageNo, 'left')} title="Posunout vlevo">
                        <ArrowLeft size={12} />
                      </button>
                      <button type="button" className="action-icon-btn" style={{ width: '28px', height: '28px' }} disabled={page.pageNo === activeIssueForEdit.pages.length} onClick={() => handleMovePage(page.pageNo, 'right')} title="Posunout vpravo">
                        <ArrowRight size={12} />
                      </button>
                      <button type="button" className="action-icon-btn delete" style={{ width: '28px', height: '28px' }} onClick={() => handleDeletePage(page.pageNo)} title="Smazat stránku">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {editingPageNo !== null && (
            <div className="admin-card" style={{ height: 'fit-content' }}>
              <h3 className="form-title">Úprava stránky {editingPageNo}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
                <div className="form-group">
                  <label>Název/Nadpis stránky</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={editPageTitle}
                    onChange={(e) => setEditPageTitle(e.target.value)}
                  />
                </div>
                
                <div className="form-group">
                  <label>Propojit se souvisejícím rozhovorem (Hotspot)</label>
                  <select 
                    className="input-field"
                    value={editPageHotspot}
                    onChange={(e) => setEditPageHotspot(e.target.value)}
                  >
                    <option value="">Žádné propojení</option>
                    {articles.map(art => (
                      <option key={art.id} value={art.id}>{art.title}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Fulltext přepis obsahu (Indexace pro Google/Seznam roboty)*</label>
                  <textarea 
                    rows={6} 
                    className="input-field" 
                    value={editPageContent}
                    onChange={(e) => setEditPageContent(e.target.value)}
                    placeholder="Text z PDF stránky..."
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className="submit-btn" onClick={handleSavePageDetails} style={{ flexGrow: 1, justifyContent: 'center' }}>
                  Uložit <Check size={16} />
                </button>
                <button type="button" className="submit-btn" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }} onClick={() => setEditingPageNo(null)}>
                  Stornovat
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
