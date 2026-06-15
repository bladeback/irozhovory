import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MagazineView from './components/MagazineView';
import ArticleModal from './components/ArticleModal';
import PdfViewer from './components/PdfViewer';
import AdminPanel from './components/AdminPanel';
import AudioPlayerBar from './components/AudioPlayerBar';
import SeoShadowDom from './components/SeoShadowDom';
import Footer from './components/Footer';
import MagazinePdfList from './components/MagazinePdfList';

import useArticles from './hooks/useArticles';
import useBanners from './hooks/useBanners';
import useIssues from './hooks/useIssues';
import useAudio from './hooks/useAudio';
import useSeoMetadata from './hooks/useSeoMetadata';
import useHashRouting from './hooks/useHashRouting';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('i_theme') || 'light');
  const [activeTab, setActiveTab] = useState('magazine');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Vše');
  const [toastMessage, setToastMessage] = useState('');
  const [adminSubTab, setAdminSubTab] = useState('dashboard');
  const [simulatedTime, setSimulatedTime] = useState(() => {
    const tzoffset = (new Date()).getTimezoneOffset() * 60000;
    return (new Date(Date.now() - tzoffset)).toISOString().slice(0, 16);
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('i_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Custom Hooks for State Management
  const {
    articles,
    editingArticleId,
    setEditingArticleId,
    newTitle,
    setNewTitle,
    newExcerpt,
    setNewExcerpt,
    newAuthor,
    setNewAuthor,
    newCategory,
    setNewCategory,
    newImage,
    setNewImage,
    newAudioUrl,
    setNewAudioUrl,
    newAudioDuration,
    setNewAudioDuration,
    publishImmediately,
    setPublishImmediately,
    publishDate,
    setPublishDate,
    publishTime,
    setPublishTime,
    newBlocks,
    setNewBlocks,
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    handleImageUpload,
    getArticleRenderedBlocks,
    handleAddArticle,
    handleEditArticle,
    handleDeleteArticle
  } = useArticles(simulatedTime, triggerToast);

  const {
    banners,
    selectedAdZone,
    setSelectedAdZone,
    activeAd,
    editAdName,
    setEditAdName,
    editAdImg,
    setEditAdImg,
    editAdTarget,
    setEditAdTarget,
    handleUpdateAd,
    handleToggleAdActive,
    getBannersByPosition
  } = useBanners();

  const {
    activeAudio,
    setActiveAudio,
    isPlaying,
    setIsPlaying,
    audioProgress,
    volume,
    audioRef,
    handlePlayAudio,
    handleBarPlayPause,
    handleVolumeChange,
    handleProgressBarClick,
    playPageTurnSound
  } = useAudio();

  const {
    issues,
    activeIssue,
    setActiveIssue,
    currentIssuePage,
    setCurrentIssuePage,
    issueSearchQuery,
    setIssueSearchQuery,
    flipDirection,
    handleNextPage,
    handlePrevPage,
    handleShareIssuePage,
    selectedIssueForEdit,
    setSelectedIssueForEdit,
    activeIssueForEdit,
    editingPageNo,
    setEditingPageNo,
    editPageTitle,
    setEditPageTitle,
    editPageContent,
    setEditPageContent,
    editPageHotspot,
    setEditPageHotspot,
    startEditPage,
    handleSavePageDetails,
    handleMovePage,
    handleDeletePage,
    handleAddBlankPage
  } = useIssues(playPageTurnSound, triggerToast);

  // Hash-based deep link routing
  const {
    selectedArticle,
    setSelectedArticle,
    activeIssue: routedIssue,
    setActiveIssue: setRoutedIssue,
    currentIssuePage: routedPage,
    setCurrentIssuePage: setRoutedPage
  } = useHashRouting(articles, issues);

  useEffect(() => {
    if (routedIssue) {
      setActiveIssue(routedIssue);
      setCurrentIssuePage(routedPage);
    } else {
      setActiveIssue(null);
    }
  }, [routedIssue, routedPage, setActiveIssue, setCurrentIssuePage]);

  // Inject SEO metadata to document head
  useSeoMetadata(selectedArticle);

  // Computed filtering
  const simulatedTimeMs = new Date(simulatedTime).getTime();
  const filteredArticles = articles.filter(art => {
    const isPublished = !art.publishTimestamp || art.publishTimestamp <= simulatedTimeMs;
    if (!isPublished) return false;

    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Vše' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const matchingIssuePages = activeIssue && issueSearchQuery
    ? activeIssue.pages.filter(p => p.content.toLowerCase().includes(issueSearchQuery.toLowerCase()))
    : [];

  const categoriesList = ['Vše', ...new Set(articles.map(art => art.category))];

  return (
    <div className="app-container">
      {activeAudio && (
        <audio 
          ref={audioRef}
          src={activeAudio.audioUrl}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {getBannersByPosition('top-header').length > 0 && (
        <div style={{ background: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'center', padding: '10px 0' }}>
          {getBannersByPosition('top-header').map(b => (
            <a key={b.id} href={b.targetUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', maxWidth: '970px', height: '90px', overflow: 'hidden' }}>
              <img src={b.imageUrl} alt={b.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </a>
          ))}
        </div>
      )}

      <Header 
        theme={theme}
        toggleTheme={toggleTheme}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        simulatedTime={simulatedTime}
        setSimulatedTime={setSimulatedTime}
      />

      {activeTab === 'magazine' && (
        <div className="category-bar">
          <div className="categories-inner">
            {categoriesList.map(cat => (
              <span 
                key={cat}
                className={`cat-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      )}

      <main className="main-wrapper">
        {activeTab === 'magazine' && (
          <MagazineView 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filteredArticles={filteredArticles}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            categoriesList={categoriesList}
            getBannersByPosition={getBannersByPosition}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'pdf' && (
          <MagazinePdfList issues={issues} />
        )}

        {activeTab === 'admin' && (
          <AdminPanel 
            adminSubTab={adminSubTab}
            setAdminSubTab={setAdminSubTab}
            articles={articles}
            issues={issues}
            banners={banners}
            simulatedTime={simulatedTime}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newExcerpt={newExcerpt}
            setNewExcerpt={setNewExcerpt}
            newAuthor={newAuthor}
            setNewAuthor={setNewAuthor}
            newCategory={newCategory}
            setNewCategory={setNewCategory}
            newImage={newImage}
            setNewImage={setNewImage}
            newAudioUrl={newAudioUrl}
            setNewAudioUrl={setNewAudioUrl}
            newAudioDuration={newAudioDuration}
            setNewAudioDuration={setNewAudioDuration}
            publishImmediately={publishImmediately}
            setPublishImmediately={setPublishImmediately}
            publishDate={publishDate}
            setPublishDate={setPublishDate}
            publishTime={publishTime}
            setPublishTime={setPublishTime}
            newBlocks={newBlocks}
            setNewBlocks={setNewBlocks}
            addBlock={addBlock}
            updateBlock={updateBlock}
            deleteBlock={deleteBlock}
            moveBlock={moveBlock}
            handleImageUpload={handleImageUpload}
            handleAddArticle={handleAddArticle}
            editingArticleId={editingArticleId}
            setEditingArticleId={setEditingArticleId}
            handleEditArticle={(art) => handleEditArticle(art, setAdminSubTab)}
            handleDeleteArticle={handleDeleteArticle}
            selectedAdZone={selectedAdZone}
            setSelectedAdZone={setSelectedAdZone}
            editAdName={editAdName}
            setEditAdName={setEditAdName}
            editAdImg={editAdImg}
            setEditAdImg={setEditAdImg}
            editAdTarget={editAdTarget}
            setEditAdTarget={setEditAdTarget}
            handleUpdateAd={handleUpdateAd}
            handleToggleAdActive={handleToggleAdActive}
            activeAd={activeAd}
            selectedIssueForEdit={selectedIssueForEdit}
            setSelectedIssueForEdit={setSelectedIssueForEdit}
            editingPageNo={editingPageNo}
            setEditingPageNo={setEditingPageNo}
            editPageTitle={editPageTitle}
            setEditPageTitle={setEditPageTitle}
            editPageContent={editPageContent}
            setEditPageContent={setEditPageContent}
            editPageHotspot={editPageHotspot}
            setEditPageHotspot={setEditPageHotspot}
            startEditPage={startEditPage}
            handleSavePageDetails={handleSavePageDetails}
            handleMovePage={handleMovePage}
            handleDeletePage={handleDeletePage}
            handleAddBlankPage={handleAddBlankPage}
            activeIssueForEdit={activeIssueForEdit}
          />
        )}
      </main>

      <ArticleModal 
        selectedArticle={selectedArticle}
        setSelectedArticle={setSelectedArticle}
        getArticleRenderedBlocks={getArticleRenderedBlocks}
        activeAudio={activeAudio}
        isPlaying={isPlaying}
        handlePlayAudio={handlePlayAudio}
      />

      <PdfViewer 
        activeIssue={activeIssue}
        setActiveIssue={setActiveIssue}
        currentIssuePage={currentIssuePage}
        setCurrentIssuePage={setCurrentIssuePage}
        issueSearchQuery={issueSearchQuery}
        setIssueSearchQuery={setIssueSearchQuery}
        handlePrevPage={handlePrevPage}
        handleNextPage={handleNextPage}
        handleShareIssuePage={handleShareIssuePage}
        flipDirection={flipDirection}
        articles={articles}
        matchingIssuePages={matchingIssuePages}
      />

      <AudioPlayerBar
        activeAudio={activeAudio}
        setActiveAudio={setActiveAudio}
        isPlaying={isPlaying}
        audioProgress={audioProgress}
        volume={volume}
        audioRef={audioRef}
        handleBarPlayPause={handleBarPlayPause}
        handleVolumeChange={handleVolumeChange}
        handleProgressBarClick={handleProgressBarClick}
      />

      <SeoShadowDom 
        articles={articles}
        issues={issues}
        getArticleRenderedBlocks={getArticleRenderedBlocks}
      />

      <Footer />

      {toastMessage && <div className="toast-notification">{toastMessage}</div>}
    </div>
  );
}
