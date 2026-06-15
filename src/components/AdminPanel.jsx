import React, { useState } from 'react';
import { LayoutDashboard, FileText, Megaphone, BookOpen, Calendar, Clock, Eye } from 'lucide-react';
import AdminBlockEditor from './AdminBlockEditor';
import AdminAdsManager from './AdminAdsManager';
import AdminPdfManager from './AdminPdfManager';

export default function AdminPanel({ 
  adminSubTab, setAdminSubTab, 
  articles, issues, banners, simulatedTime, 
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
  handleEditArticle, handleDeleteArticle, 
  selectedAdZone, setSelectedAdZone, 
  editAdName, setEditAdName, 
  editAdImg, setEditAdImg, 
  editAdTarget, setEditAdTarget, 
  handleUpdateAd, handleToggleAdActive, activeAd, 
  selectedIssueForEdit, setSelectedIssueForEdit, 
  editingPageNo, setEditingPageNo, 
  editPageTitle, setEditPageTitle, 
  editPageContent, setEditPageContent, 
  editPageHotspot, setEditPageHotspot, 
  startEditPage, handleSavePageDetails, handleMovePage, handleDeletePage, handleAddBlankPage, 
  activeIssueForEdit 
}) {
  // Local state for block editor tabs and device viewports
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [editorActiveTab, setEditorActiveTab] = useState('content');

  return (
    <div className="admin-layout">
      {/* Admin Side Menu */}
      <div className="admin-sidebar">
        <div className="admin-sidebar-title">Menu redakce</div>
        <button 
          className={`admin-menu-btn ${adminSubTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setAdminSubTab('dashboard')}
        >
          <LayoutDashboard size={18} /> Nástěnka
        </button>
        <button 
          className={`admin-menu-btn ${adminSubTab === 'articles' ? 'active' : ''}`}
          onClick={() => setAdminSubTab('articles')}
        >
          <FileText size={18} /> Blokový Editor
        </button>
        <button 
          className={`admin-menu-btn ${adminSubTab === 'ads' ? 'active' : ''}`}
          onClick={() => setAdminSubTab('ads')}
        >
          <Megaphone size={18} /> Mapa reklam
        </button>
        <button 
          className={`admin-menu-btn ${adminSubTab === 'pdf' ? 'active' : ''}`}
          onClick={() => setAdminSubTab('pdf')}
        >
          <BookOpen size={18} /> PDF Správce
        </button>
      </div>

      {/* Admin Content Area */}
      <div className="admin-content">
        {adminSubTab === 'dashboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon"><FileText size={20} /></div>
                <div className="stat-info">
                  <span className="stat-val">{articles.length}</span>
                  <span className="stat-lbl">Publikovaných článků</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Megaphone size={20} /></div>
                <div className="stat-info">
                  <span className="stat-val">{banners.length}</span>
                  <span className="stat-lbl">Aktivních reklam</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><BookOpen size={20} /></div>
                <div className="stat-info">
                  <span className="stat-val">{issues.length}</span>
                  <span className="stat-lbl">Tištěných vydání</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon"><Eye size={20} /></div>
                <div className="stat-info">
                  <span className="stat-val">{articles.reduce((acc, a) => acc + a.views, 0)}</span>
                  <span className="stat-lbl">Celkem přečtení</span>
                </div>
              </div>
            </div>

            <div className="admin-card" style={{ background: 'var(--bg-secondary)', borderLeft: '4px solid var(--brand-color)' }}>
              <h3 className="form-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Calendar size={20} className="text-primary" /> Redakční kalendář & Publikační fronta
              </h3>
              
              {articles.filter(a => a.publishTimestamp && a.publishTimestamp > new Date(simulatedTime).getTime()).length === 0 ? (
                <div style={{ padding: '24px', textAlign: 'center', border: '1px dashed var(--border-color)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '13px' }}>
                  Žádné články nejsou aktuálně naplánovány do budoucna. Všechny články jsou již vydány.
                </div>
              ) : (
                <div className="editorial-timeline" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {articles
                    .filter(a => a.publishTimestamp && a.publishTimestamp > new Date(simulatedTime).getTime())
                    .sort((a, b) => a.publishTimestamp - b.publishTimestamp)
                    .map(art => {
                      const diffMs = art.publishTimestamp - new Date(simulatedTime).getTime();
                      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
                      const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                      const countdownText = diffDays > 0 
                        ? `Publikuje se za ${diffDays} d a ${diffHours} h` 
                        : `Publikuje se za ${diffHours} h`;

                      return (
                        <div key={art.id} className="timeline-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                          <img src={art.image} alt={art.title} style={{ width: '48px', height: '48px', borderRadius: '4px', objectFit: 'cover' }} />
                          <div style={{ flexGrow: 1 }}>
                            <h4 style={{ fontWeight: '700', fontSize: '13px', margin: 0, color: 'var(--text-primary)' }}>{art.title}</h4>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                              Naplánováno na: {new Date(art.publishTimestamp).toLocaleString('cs-CZ')} ({countdownText})
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        )}

        {adminSubTab === 'articles' && (
          <AdminBlockEditor 
            newTitle={newTitle} setNewTitle={setNewTitle}
            newExcerpt={newExcerpt} setNewExcerpt={setNewExcerpt}
            newAuthor={newAuthor} setNewAuthor={setNewAuthor}
            newCategory={newCategory} setNewCategory={setNewCategory}
            newImage={newImage} setNewImage={setNewImage}
            newAudioUrl={newAudioUrl} setNewAudioUrl={setNewAudioUrl}
            newAudioDuration={newAudioDuration} setNewAudioDuration={setNewAudioDuration}
            publishImmediately={publishImmediately} setPublishImmediately={setPublishImmediately}
            publishDate={publishDate} setPublishDate={setPublishDate}
            publishTime={publishTime} setPublishTime={setPublishTime}
            newBlocks={newBlocks} setNewBlocks={setNewBlocks}
            addBlock={addBlock} updateBlock={updateBlock} deleteBlock={deleteBlock} moveBlock={moveBlock} handleImageUpload={handleImageUpload}
            handleAddArticle={handleAddArticle}
            editingArticleId={editingArticleId} setEditingArticleId={setEditingArticleId}
            articles={articles} handleEditArticle={handleEditArticle} handleDeleteArticle={handleDeleteArticle}
            editorActiveTab={editorActiveTab} setEditorActiveTab={setEditorActiveTab}
            previewDevice={previewDevice} setPreviewDevice={setPreviewDevice}
          />
        )}

        {adminSubTab === 'ads' && (
          <AdminAdsManager 
            selectedAdZone={selectedAdZone} setSelectedAdZone={setSelectedAdZone}
            editAdName={editAdName} setEditAdName={setEditAdName}
            editAdImg={editAdImg} setEditAdImg={setEditAdImg}
            editAdTarget={editAdTarget} setEditAdTarget={setEditAdTarget}
            handleUpdateAd={handleUpdateAd} handleToggleAdActive={handleToggleAdActive}
            banners={banners} activeAd={activeAd}
          />
        )}

        {adminSubTab === 'pdf' && (
          <AdminPdfManager 
            issues={issues}
            selectedIssueForEdit={selectedIssueForEdit} setSelectedIssueForEdit={setSelectedIssueForEdit}
            editingPageNo={editingPageNo} setEditingPageNo={setEditingPageNo}
            editPageTitle={editPageTitle} setEditPageTitle={setEditPageTitle}
            editPageContent={editPageContent} setEditPageContent={setEditPageContent}
            editPageHotspot={editPageHotspot} setEditPageHotspot={setEditPageHotspot}
            startEditPage={startEditPage} handleSavePageDetails={handleSavePageDetails} handleMovePage={handleMovePage} handleDeletePage={handleDeletePage} handleAddBlankPage={handleAddBlankPage}
            articles={articles} activeIssueForEdit={activeIssueForEdit}
          />
        )}
      </div>
    </div>
  );
}
