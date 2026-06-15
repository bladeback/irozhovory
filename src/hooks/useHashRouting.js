import { useState, useEffect } from 'react';

export default function useHashRouting(articles, issues) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeIssue, setActiveIssue] = useState(null);
  const [currentIssuePage, setCurrentIssuePage] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#rozhovor-')) {
        const artId = parseInt(hash.replace('#rozhovor-', ''));
        const art = articles.find(a => a.id === artId);
        if (art) {
          setSelectedArticle(art);
          setActiveIssue(null);
        }
      } else if (hash.startsWith('#casopis-')) {
        const parts = hash.split('-strana-');
        const issueId = parseInt(parts[0].replace('#casopis-', ''));
        const pageNo = parts[1] ? parseInt(parts[1]) - 1 : 0;
        
        const issue = issues.find(i => i.id === issueId);
        if (issue) {
          setActiveIssue(issue);
          setCurrentIssuePage(Math.max(0, Math.min(pageNo, issue.pages.length - 1)));
          setSelectedArticle(null);
        }
      } else if (!hash || hash === '#') {
        setSelectedArticle(null);
        setActiveIssue(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [articles, issues]);

  useEffect(() => {
    if (selectedArticle) {
      const newHash = `#rozhovor-${selectedArticle.id}`;
      if (window.location.hash !== newHash) {
        window.location.hash = newHash;
      }
    } else if (activeIssue) {
      const newHash = `#casopis-${activeIssue.id}-strana-${currentIssuePage + 1}`;
      if (window.location.hash !== newHash) {
        window.location.hash = newHash;
      }
    } else {
      if (window.location.hash && !window.location.hash.includes('admin') && !window.location.hash.includes('preview')) {
        window.location.hash = '';
      }
    }
  }, [selectedArticle, activeIssue, currentIssuePage]);

  return {
    selectedArticle,
    setSelectedArticle,
    activeIssue,
    setActiveIssue,
    currentIssuePage,
    setCurrentIssuePage
  };
}
