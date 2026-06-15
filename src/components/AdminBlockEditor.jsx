import React, { useState, useRef, useCallback } from 'react';
import { 
  ArrowUp, ArrowDown, Trash2, Plus, Heading as HeadingIcon, 
  Quote as QuoteIcon, Image as ImageIcon, FileText, Check, 
  Eye, Laptop, Smartphone, Sparkles, CheckSquare, X
} from 'lucide-react';
import BlockContentEditable from './BlockContentEditable';
import AdminArticlePreview from './AdminArticlePreview';
import AdminSeoHub from './AdminSeoHub';

export default function AdminBlockEditor({ 
  newTitle, setNewTitle, 
  newExcerpt, setNewExcerpt, 
  newAuthor, setNewAuthor, 
  newCategory, setNewCategory, 
  newImage, setNewImage, 
  newAudioUrl, setNewAudioUrl, 
  newAudioDuration, setNewAudioDuration, 
  publishImmediately, setPublishImmediately, 
  publishDate, setPublishDate, 
  publishTime, setPublishTime, 
  newBlocks, setNewBlocks, 
  addBlock, updateBlock, deleteBlock, moveBlock, handleImageUpload, 
  handleAddArticle, 
  editingArticleId, setEditingArticleId, 
  articles, handleEditArticle, handleDeleteArticle, 
  editorActiveTab, setEditorActiveTab, 
  previewDevice, setPreviewDevice 
}) {
  // Inline link inserter state — stores saved selection + per-context (excerpt or block id)
  const [linkInput, setLinkInput] = useState({ visible: false, context: null, url: '' });
  const savedSelectionRef = useRef(null);

  const saveSelection = useCallback(() => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      savedSelectionRef.current = sel.getRangeAt(0).cloneRange();
      return true; // text is selected
    }
    savedSelectionRef.current = null;
    return false; // nothing selected
  }, []);

  const openLinkInput = useCallback((context, e) => {
    e.preventDefault();
    const hasSelection = saveSelection();
    if (!hasSelection) {
      // Flash a hint on the button — nothing to do without selection
      return;
    }
    setLinkInput({ visible: true, context, url: '' });
  }, [saveSelection]);

  const applyLink = useCallback((url) => {
    const range = savedSelectionRef.current;
    if (!url || !range || range.collapsed) {
      cancelLink();
      return;
    }

    const fullUrl = url.startsWith('http') ? url : 'https://' + url;

    // Find the contenteditable container that owns this range
    const container = range.commonAncestorContainer.nodeType === Node.TEXT_NODE
      ? range.commonAncestorContainer.parentElement
      : range.commonAncestorContainer;
    const editableEl = container.closest('[contenteditable="true"]');

    // Build the anchor element
    const anchor = document.createElement('a');
    anchor.href = fullUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.color = 'var(--accent-cyan, #00b4d8)';
    anchor.style.textDecoration = 'underline';

    try {
      // Wrap selected content inside the anchor — safest path
      range.surroundContents(anchor);
    } catch {
      // Fallback: selection spans multiple elements (e.g. bold + normal text)
      // Extract the fragment and put it inside anchor
      anchor.appendChild(range.extractContents());
      range.insertNode(anchor);
    }

    // Trigger native 'input' event so BlockContentEditable's onInput fires
    // and updates the React block state with the new innerHTML
    if (editableEl) {
      editableEl.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Place cursor after the link
    const newRange = document.createRange();
    newRange.setStartAfter(anchor);
    newRange.collapse(true);
    const sel = window.getSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(newRange);
    }

    setLinkInput({ visible: false, context: null, url: '' });
    savedSelectionRef.current = null;
  }, []);  // eslint-disable-line

  const cancelLink = useCallback(() => {
    setLinkInput({ visible: false, context: null, url: '' });
    savedSelectionRef.current = null;
  }, []);

  // Inline URL input — appears inside the toolbar after clicking 🔗 Odkaz
  const LinkInputInline = ({ context }) =>
    linkInput.visible && linkInput.context === context ? (
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '6px' }}>
        <input
          autoFocus
          type="url"
          placeholder="https://..."
          value={linkInput.url}
          onChange={(e) => setLinkInput(prev => ({ ...prev, url: e.target.value }))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); applyLink(linkInput.url); }
            if (e.key === 'Escape') cancelLink();
          }}
          style={{
            fontSize: '11px', padding: '2px 6px', border: '1px solid var(--brand-color)',
            borderRadius: '4px', outline: 'none', width: '160px',
            background: 'var(--bg-secondary)', color: 'var(--text-primary)'
          }}
        />
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); applyLink(linkInput.url); }}
          style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '4px', border: 'none', background: 'var(--brand-color)', color: '#fff', cursor: 'pointer', fontWeight: '700' }}
        >OK</button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); cancelLink(); }}
          style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
        >✕</button>
      </div>
    ) : null;


  return (
    <div className="admin-editor-split">
      {/* LEFT COLUMN: BLOCK EDITOR FORM */}
      <div className="editor-left">
        <form onSubmit={handleAddArticle} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 className="form-title">{editingArticleId ? 'Editace rozhovoru' : 'Nový rozhovor z redakce'}</h3>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Titulek rozhovoru*</label>
              <input 
                type="text" 
                className="input-field" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Autor*</label>
              <input 
                type="text" 
                className="input-field" 
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Kategorie*</label>
              <input 
                type="text" 
                className="input-field" 
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Hlavní fotka (URL)*</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  type="button" 
                  className="add-block-btn" 
                  style={{ background: 'var(--brand-gradient)', color: '#ffffff', border: 'none', fontSize: '11px', whiteSpace: 'nowrap' }}
                  onClick={() => document.getElementById('main-img-upload').click()}
                >
                  <Plus size={12} /> Z počítače
                </button>
                <input 
                  type="file" 
                  id="main-img-upload" 
                  accept="image/*" 
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => setNewImage(ev.target.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                <input 
                  type="text" 
                  className="input-field" 
                  value={newImage.startsWith('data:') ? 'Hlavní fotka nahrána z PC' : newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="Nebo zadejte URL..."
                  disabled={newImage.startsWith('data:')}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Audioverze MP3 (nepovinné)</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Odkaz na MP3 nahrávku..."
                value={newAudioUrl}
                onChange={(e) => setNewAudioUrl(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Délka audia</label>
              <input 
                type="text" 
                className="input-field" 
                value={newAudioDuration}
                onChange={(e) => setNewAudioDuration(e.target.value)}
              />
            </div>
            <div className="form-group full-width">
              <label>Stručný perex (Excerpt)*</label>
              <div className="block-formatting-toolbar" style={{ display: 'flex', gap: '4px', alignItems: 'center', marginBottom: '8px', padding: '4px', background: 'var(--bg-tertiary)', borderRadius: '4px', border: '1px solid var(--border-color)', width: 'fit-content' }}>
                <button
                  type="button"
                  className="format-btn"
                  title="Tučné"
                  style={{ border: 'none', background: 'transparent', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer', fontWeight: '800', color: 'var(--text-primary)' }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    document.execCommand('bold', false, null);
                  }}
                >
                  B
                </button>
                <button
                  type="button"
                  className="format-btn"
                  title="Kurzíva"
                  style={{ border: 'none', background: 'transparent', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer', fontStyle: 'italic', color: 'var(--text-primary)' }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    document.execCommand('italic', false, null);
                  }}
                >
                  I
                </button>
                <button
                  type="button"
                  className="format-btn"
                  title="Vložit odkaz"
                  style={{ border: 'none', background: 'transparent', padding: '2px 6px', borderRadius: '3px', cursor: 'pointer', color: 'var(--text-primary)', fontSize: '11px' }}
                  onMouseDown={(e) => openLinkInput('excerpt', e)}
                >
                  🔗 Odkaz
                </button>
                <LinkInputInline context="excerpt" />
              </div>
              <BlockContentEditable
                className="block-input contenteditable-editor"
                value={newExcerpt}
                onChange={(val) => setNewExcerpt(val)}
                placeholder="Stručné představení rozhovoru a hosta..."
                style={{
                  minHeight: '60px',
                  fontSize: '14px',
                  fontWeight: '500',
                  lineHeight: '1.6'
                }}
              />
            </div>
          </div>

          {/* Blocks List */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
            <label style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px', display: 'block' }}>
              Struktura a obsah rozhovoru (Bloky)
            </label>
            
            <div className="blocks-list">
              {newBlocks.map((block, index) => (
                <div key={block.id} className={`block-item ${block.type}`}>
                  <span className="block-type-indicator">{block.type}</span>
                  
                  <div className="block-handle">
                    <button type="button" className="action-icon-btn" style={{ width: '22px', height: '22px' }} onClick={() => moveBlock(block.id, 'up')} disabled={index === 0}>
                      <ArrowUp size={12} />
                    </button>
                    <button type="button" className="action-icon-btn" style={{ width: '22px', height: '22px' }} onClick={() => moveBlock(block.id, 'down')} disabled={index === newBlocks.length - 1}>
                      <ArrowDown size={12} />
                    </button>
                  </div>
                  
                  <div className="block-field">
                    {(block.type === 'paragraph' || block.type === 'heading' || block.type === 'quote') && (
                      <div className="block-formatting-toolbar" style={{ display: 'flex', gap: '4px', alignItems: 'center', marginBottom: '8px', padding: '4px', background: 'var(--bg-tertiary)', borderRadius: '4px', border: '1px solid var(--border-color)', width: 'fit-content' }}>
                        <button
                          type="button"
                          className="format-btn"
                          title="Tučné"
                          style={{ border: 'none', background: 'transparent', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer', fontWeight: '800', color: 'var(--text-primary)' }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            document.execCommand('bold', false, null);
                          }}
                        >
                          B
                        </button>
                        <button
                          type="button"
                          className="format-btn"
                          title="Kurzíva"
                          style={{ border: 'none', background: 'transparent', padding: '2px 8px', borderRadius: '3px', cursor: 'pointer', fontStyle: 'italic', color: 'var(--text-primary)' }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            document.execCommand('italic', false, null);
                          }}
                        >
                          I
                        </button>
                        <button
                          type="button"
                          className="format-btn"
                          title="Vložit odkaz"
                          style={{ border: 'none', background: 'transparent', padding: '2px 6px', borderRadius: '3px', cursor: 'pointer', color: 'var(--text-primary)', fontSize: '11px' }}
                          onMouseDown={(e) => openLinkInput(block.id, e)}
                        >
                          🔗 Odkaz
                        </button>
                        <LinkInputInline context={block.id} />
                        
                        <div className="color-palette" style={{ display: 'flex', gap: '2px', borderLeft: '1px solid var(--border-color)', paddingLeft: '4px', marginLeft: '4px' }}>
                          {['#12131a', '#0284c7', '#0f766e', '#16a34a', '#dc2626'].map(color => (
                            <button
                              key={color}
                              type="button"
                              className="color-swatch"
                              style={{ width: '16px', height: '16px', borderRadius: '50%', border: '1px solid var(--border-color)', backgroundColor: color, cursor: 'pointer' }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                document.execCommand('foreColor', false, color);
                              }}
                            />
                          ))}
                        </div>
                        
                        {block.type === 'heading' && (
                          <div style={{ display: 'flex', gap: '2px', borderLeft: '1px solid var(--border-color)', paddingLeft: '4px', marginLeft: '4px' }}>
                            {['h2', 'h3', 'h4'].map(lvl => (
                              <button
                                key={lvl}
                                type="button"
                                className={`format-btn ${block.level === lvl || (!block.level && lvl === 'h3') ? 'active' : ''}`}
                                style={{
                                  border: 'none',
                                  background: (block.level === lvl || (!block.level && lvl === 'h3')) ? 'var(--brand-color)' : 'transparent',
                                  color: (block.level === lvl || (!block.level && lvl === 'h3')) ? '#ffffff' : 'var(--text-primary)',
                                  padding: '2px 6px',
                                  borderRadius: '3px',
                                  fontSize: '9px',
                                  fontWeight: '800',
                                  cursor: 'pointer'
                                }}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  updateBlock(block.id, { level: lvl });
                                }}
                              >
                                {lvl.toUpperCase()}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {block.type === 'paragraph' && (
                      <BlockContentEditable
                        className="block-input contenteditable-editor"
                        value={block.value}
                        onChange={(val) => updateBlock(block.id, { value: val })}
                        placeholder="Napište odstavec rozhovoru..."
                        blockId={block.id}
                      />
                    )}
                    {block.type === 'heading' && (
                      <BlockContentEditable
                        className="block-input contenteditable-editor header-input"
                        value={block.value}
                        onChange={(val) => updateBlock(block.id, { value: val })}
                        placeholder="Vložte podnadpis..."
                        blockId={block.id}
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: block.level === 'h2' ? '22px' : block.level === 'h4' ? '15px' : '18px',
                          fontWeight: '700'
                        }}
                      />
                    )}
                    {block.type === 'quote' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <BlockContentEditable
                          className="block-input contenteditable-editor quote-input"
                          value={block.value}
                          onChange={(val) => updateBlock(block.id, { value: val })}
                          placeholder="„Zvýrazněná citace...“"
                          blockId={block.id}
                          style={{ fontStyle: 'italic', borderLeft: '3px solid var(--brand-color)' }}
                        />
                        <input 
                          type="text"
                          className="input-field block-input-caption"
                          value={block.caption || ''}
                          onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                          placeholder="Autor citátu (nepovinné)"
                        />
                      </div>
                    )}

                    {block.type === 'image' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <div style={{ flexGrow: 1, position: 'relative' }}>
                            <input 
                              type="file" 
                              id={`file-${block.id}`}
                              accept="image/*"
                              style={{ display: 'none' }}
                              onChange={(e) => handleImageUpload(block.id, e.target.files[0])}
                            />
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button 
                                type="button" 
                                className="add-block-btn" 
                                style={{ background: 'var(--brand-gradient)', color: '#ffffff', border: 'none' }}
                                onClick={() => document.getElementById(`file-${block.id}`).click()}
                              >
                                <Plus size={14} /> Vybrat z PC
                              </button>
                              <input 
                                type="text"
                                className="input-field"
                                style={{ flexGrow: 1, padding: '6px 12px' }}
                                value={block.value.startsWith('data:') ? 'Obrázek nahrán z počítače' : block.value}
                                onChange={(e) => updateBlock(block.id, { value: e.target.value })}
                                placeholder="Nebo zadejte URL odkaz..."
                                disabled={block.value.startsWith('data:')}
                              />
                            </div>
                          </div>
                          <select 
                            className="input-field" 
                            value={block.alignment || 'center'}
                            onChange={(e) => updateBlock(block.id, { alignment: e.target.value })}
                          >
                            <option value="center">Na střed</option>
                            <option value="left">Zarovnat vlevo</option>
                            <option value="right">Zarovnat vpravo</option>
                          </select>
                        </div>

                        {block.compressedSize && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', background: 'rgba(0, 230, 118, 0.08)', color: '#00c853', padding: '6px 12px', borderRadius: '4px', fontWeight: '700' }}>
                            <CheckSquare size={12} />
                            <span>Konverze 2.0: Původní {block.originalSize} ➔ Zmenšeno na {block.compressedSize} ve formátu WebP (Úspora {block.savings} kapacity!)</span>
                          </div>
                        )}

                        {block.value && (
                          <div style={{ position: 'relative', height: '120px', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)', margin: '4px 0' }}>
                            <img src={block.value} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button 
                              type="button" 
                              className="close-btn" 
                              style={{ position: 'absolute', top: '8px', right: '8px', width: '28px', height: '28px', background: 'rgba(0,0,0,0.5)', color: '#ffffff', border: 'none', borderRadius: '50%' }}
                              onClick={() => updateBlock(block.id, { value: '', originalSize: null, compressedSize: null })}
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}

                        <input 
                          type="text"
                          className="input-field block-input-caption"
                          value={block.caption || ''}
                          onChange={(e) => updateBlock(block.id, { caption: e.target.value })}
                          placeholder="Popisek fotografie..."
                        />
                      </div>
                    )}
                  </div>

                  <div className="block-actions">
                    <button type="button" className="action-icon-btn delete" onClick={() => deleteBlock(block.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Add Block Selector */}
            <div className="add-block-bar">
              <button type="button" className="add-block-btn" onClick={() => addBlock('paragraph')}>
                <FileText size={14} /> + Odstavec
              </button>
              <button type="button" className="add-block-btn" onClick={() => addBlock('heading')}>
                <HeadingIcon size={14} /> + Nadpis
              </button>
              <button type="button" className="add-block-btn" onClick={() => addBlock('quote')}>
                <QuoteIcon size={14} /> + Citace
              </button>
              <button type="button" className="add-block-btn" onClick={() => addBlock('image')}>
                <ImageIcon size={14} /> + Obrázek
              </button>
            </div>
          </div>

          {/* Publishing Settings Container */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginTop: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: '700', marginBottom: '10px', display: 'block', color: 'var(--text-primary)' }}>
              Nastavení publikace (Plánované odložené vydání)
            </label>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer', color: 'var(--text-primary)' }}>
                <input 
                  type="checkbox" 
                  checked={publishImmediately} 
                  onChange={(e) => setPublishImmediately(e.target.checked)} 
                />
                Publikovat okamžitě
              </label>
              
              {!publishImmediately && (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input 
                    type="date" 
                    className="input-field" 
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                    value={publishDate} 
                    onChange={(e) => setPublishDate(e.target.value)} 
                    required={!publishImmediately}
                  />
                  <input 
                    type="time" 
                    className="input-field" 
                    style={{ padding: '6px 12px', fontSize: '12px' }}
                    value={publishTime} 
                    onChange={(e) => setPublishTime(e.target.value)} 
                    required={!publishImmediately}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Submit Actions */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
            <button type="submit" className="submit-btn" style={{ flexGrow: 1, justifyContent: 'center' }}>
              {editingArticleId ? 'Uložit změny rozhovoru' : 'Uložit a publikovat rozhovor'} 
              <Check size={16} style={{ marginLeft: '6px' }} />
            </button>
            {editingArticleId && (
              <button 
                type="button" 
                className="submit-btn" 
                style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
                onClick={() => {
                  setEditingArticleId(null);
                  setNewTitle('Nový rozhovor z redakce');
                  setNewExcerpt('Stručný popisek rozhovoru.');
                  setNewAuthor('Anna Rásochová');
                  setNewCategory('Podnikání');
                  setNewImage('https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80');
                  setNewAudioUrl('');
                  setNewAudioDuration('6:30');
                  setPublishImmediately(true);
                  setPublishDate('');
                  setPublishTime('');
                  setNewBlocks([
                    { id: 1, type: 'paragraph', value: 'Vítejte v novém blokovém editoru. Můžete klikat na jednotlivé odstavce a přímo měnit jejich obsah.' }
                  ]);
                }}
              >
                Zrušit
              </button>
            )}
          </div>
        </form>

        {/* Manage published articles */}
        <div className="admin-items-list" style={{ marginTop: '24px' }}>
          <h3 className="form-title" style={{ marginBottom: '8px' }}>Seznam publikovaných rozhovorů</h3>
          {articles.map(art => (
            <div key={art.id} className="admin-item-row">
              <div className="admin-item-info">
                <img src={art.image} alt={art.title} className="admin-item-img" />
                <div>
                  <div className="admin-item-name">{art.title}</div>
                  <div className="admin-item-meta">
                    {art.category} • {art.date} v {art.time} {art.publishTimestamp > Date.now() && <span style={{ color: 'var(--brand-color)', fontWeight: 'bold' }}>(Naplánováno)</span>}
                  </div>
                </div>
              </div>
              <div className="admin-item-actions" style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="action-icon-btn" onClick={() => handleEditArticle(art)} title="Editovat rozhovor">
                  <FileText size={14} />
                </button>
                <button type="button" className="action-icon-btn delete" onClick={() => handleDeleteArticle(art.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN: PREVIEW & SEO */}
      <div className="editor-right">
        <div className="preview-device-toggle" style={{ display: 'flex', justifyContent: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px', paddingBottom: '12px' }}>
          <button 
            type="button" 
            className={`preview-toggle-btn ${editorActiveTab === 'content' ? 'active' : ''}`}
            onClick={() => setEditorActiveTab('content')}
            style={{ border: 'none', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            <Eye size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Živý Náhled
          </button>
          <button 
            type="button" 
            className={`preview-toggle-btn ${editorActiveTab === 'seo' ? 'active' : ''}`}
            onClick={() => setEditorActiveTab('seo')}
            style={{ border: 'none', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            <Sparkles size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> SEO & AI Hub
          </button>
        </div>

        {editorActiveTab === 'content' ? (
          <AdminArticlePreview
            previewDevice={previewDevice}
            setPreviewDevice={setPreviewDevice}
            newCategory={newCategory}
            newTitle={newTitle}
            newAuthor={newAuthor}
            newImage={newImage}
            newExcerpt={newExcerpt}
            newBlocks={newBlocks}
          />
        ) : (
          <AdminSeoHub
            newTitle={newTitle}
            newExcerpt={newExcerpt}
            newAuthor={newAuthor}
            newCategory={newCategory}
            newImage={newImage}
            newBlocks={newBlocks}
          />
        )}
      </div>
    </div>
  );
}
