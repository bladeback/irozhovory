import { useState, useEffect } from 'react';
import { initialIssues } from '../mockData';

export default function useIssues(playPageTurnSound, triggerToast) {
  const [issues, setIssues] = useState(() => {
    const saved = localStorage.getItem('i_issues');
    return saved ? JSON.parse(saved) : initialIssues;
  });

  useEffect(() => {
    localStorage.setItem('i_issues', JSON.stringify(issues));
  }, [issues]);

  const [activeIssue, setActiveIssue] = useState(null);
  const [currentIssuePage, setCurrentIssuePage] = useState(0);
  const [issueSearchQuery, setIssueSearchQuery] = useState('');
  const [flipDirection, setFlipDirection] = useState(null);

  const [selectedIssueForEdit, setSelectedIssueForEdit] = useState(null);

  useEffect(() => {
    if (issues.length > 0 && !selectedIssueForEdit) {
      setSelectedIssueForEdit(issues[0].id);
    }
  }, [issues, selectedIssueForEdit]);

  const activeIssueForEdit = issues.find(i => i.id === selectedIssueForEdit);

  const [editingPageNo, setEditingPageNo] = useState(null);
  const [editPageTitle, setEditPageTitle] = useState('');
  const [editPageContent, setEditPageContent] = useState('');
  const [editPageHotspot, setEditPageHotspot] = useState('');

  const handleNextPage = () => {
    if (!activeIssue) return;
    const isCover = activeIssue.pages[currentIssuePage].type === 'cover';
    const step = isCover ? 1 : 2;
    if (currentIssuePage + step < activeIssue.pages.length) {
      setFlipDirection('next');
      if (playPageTurnSound) playPageTurnSound();
      setTimeout(() => {
        setCurrentIssuePage(prev => prev + step);
        setFlipDirection(null);
      }, 300);
    }
  };

  const handlePrevPage = () => {
    if (!activeIssue || currentIssuePage === 0) return;
    setFlipDirection('prev');
    if (playPageTurnSound) playPageTurnSound();
    setTimeout(() => {
      const prevPageIsCover = activeIssue.pages[currentIssuePage - 1].type === 'cover';
      setCurrentIssuePage(prev => Math.max(0, prevPageIsCover ? prev - 1 : prev - 2));
      setFlipDirection(null);
    }, 300);
  };

  const handleShareIssuePage = () => {
    if (!activeIssue) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#casopis-${activeIssue.id}-strana-${currentIssuePage + 1}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      if (triggerToast) triggerToast(`Odkaz na stranu ${currentIssuePage + 1} zkopírován do schránky!`);
    }).catch(err => {
      console.error("Failed to copy URL:", err);
    });
  };

  const startEditPage = (page) => {
    setEditingPageNo(page.pageNo);
    setEditPageTitle(page.title);
    setEditPageContent(page.content);
    setEditPageHotspot(page.hotspotArticleId || '');
  };

  const handleSavePageDetails = () => {
    if (!activeIssueForEdit || !editingPageNo) return;
    const updatedPages = activeIssueForEdit.pages.map(p => p.pageNo === editingPageNo ? {
      ...p,
      title: editPageTitle,
      content: editPageContent,
      hotspotArticleId: editPageHotspot ? parseInt(editPageHotspot) : null
    } : p);

    setIssues(issues.map(i => i.id === selectedIssueForEdit ? { ...i, pages: updatedPages } : i));
    setEditingPageNo(null);
    alert('Podrobnosti stránky byly uloženy a text indexován pro SEO!');
  };

  const handleMovePage = (pageNo, direction) => {
    if (!activeIssueForEdit) return;
    const index = activeIssueForEdit.pages.findIndex(p => p.pageNo === pageNo);
    if (index === -1) return;
    const newIdx = direction === 'left' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= activeIssueForEdit.pages.length) return;

    const updatedPages = [...activeIssueForEdit.pages];
    const temp = updatedPages[index];
    updatedPages[index] = updatedPages[newIdx];
    updatedPages[newIdx] = temp;

    const finalPages = updatedPages.map((p, idx) => ({ ...p, pageNo: idx + 1 }));
    setIssues(issues.map(i => i.id === selectedIssueForEdit ? { ...i, pages: finalPages } : i));
  };

  const handleDeletePage = (pageNo) => {
    if (!activeIssueForEdit) return;
    const filtered = activeIssueForEdit.pages.filter(p => p.pageNo !== pageNo);
    const finalPages = filtered.map((p, idx) => ({ ...p, pageNo: idx + 1 }));
    setIssues(issues.map(i => i.id === selectedIssueForEdit ? { ...i, pages: finalPages } : i));
  };

  const handleAddBlankPage = () => {
    if (!activeIssueForEdit) return;
    const newPageNo = activeIssueForEdit.pages.length + 1;
    const newPage = {
      pageNo: newPageNo,
      type: 'article',
      title: `Nová strana ${newPageNo}`,
      content: 'Zde zadejte textový přepis stránky pro vyhledávače a vyhledávání...',
      bg: '#ffffff'
    };

    const updatedPages = [...activeIssueForEdit.pages, newPage];
    setIssues(issues.map(i => i.id === selectedIssueForEdit ? { ...i, pages: updatedPages } : i));
  };

  return {
    issues,
    setIssues,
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
  };
}
