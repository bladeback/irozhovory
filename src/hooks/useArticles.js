import { useState, useEffect } from 'react';
import { initialArticles } from '../mockData';
import { compressAndUploadImage } from '../utils/imageCompressor';
import { getArticleRenderedBlocks, buildContentFromBlocks } from '../utils/articleUtils';

export default function useArticles(simulatedTime, triggerToast) {
  const [articles, setArticles] = useState(() => {
    const saved = localStorage.getItem('i_articles');
    if (!saved) return initialArticles;
    
    const savedList = JSON.parse(saved);
    const savedIds = new Set(savedList.map(a => a.id));
    const newArticles = initialArticles.filter(a => !savedIds.has(a.id));
    
    if (newArticles.length > 0) {
      const merged = [...newArticles, ...savedList];
      return merged;
    }
    return savedList;
  });

  useEffect(() => {
    localStorage.setItem('i_articles', JSON.stringify(articles));
  }, [articles]);

  // Editor form states
  const [editingArticleId, setEditingArticleId] = useState(null);
  const [newTitle, setNewTitle] = useState('Nový inspirativní rozhovor');
  const [newExcerpt, setNewExcerpt] = useState('Stručné představení rozhovoru a hosta, které se zobrazí na hlavní kartě.');
  const [newAuthor, setNewAuthor] = useState('Anna Rásochová');
  const [newCategory, setNewCategory] = useState('Podnikání');
  const [newImage, setNewImage] = useState('https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80');
  const [newAudioUrl, setNewAudioUrl] = useState('');
  const [newAudioDuration, setNewAudioDuration] = useState('6:30');
  const [publishImmediately, setPublishImmediately] = useState(true);
  const [publishDate, setPublishDate] = useState('');
  const [publishTime, setPublishTime] = useState('');
  const [newBlocks, setNewBlocks] = useState([
    { id: 1, type: 'paragraph', value: 'Vítejte v novém blokovém editoru. Můžete klikat na jednotlivé odstavce.' },
    { id: 2, type: 'heading', value: 'Jak vznikl nápad na modernizaci platformy?' },
    { id: 3, type: 'paragraph', value: '„Chtěli jsme vytvořit prostředí, které dává autorům absolutní svobodu při formátování.“' },
    { id: 4, type: 'quote', value: 'Podnikání není jen o vydělávání peněz, je to především o odvaze věci měnit a posouvat společnost kupředu.', caption: 'Citovaný host' },
    { id: 5, type: 'image', value: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=800&q=80', caption: 'Pracovní schůzka redakčního týmu v Karlíně', alignment: 'center' }
  ]);

  const addBlock = (type) => {
    const id = Date.now();
    let newBlock = { id, type, value: '' };
    if (type === 'image') {
      newBlock.value = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80';
      newBlock.caption = 'Popisek obrázku...';
      newBlock.alignment = 'center';
    } else if (type === 'quote') {
      newBlock.value = '„Tento citát bude zvýrazněný přesně v designu CzechCrunch.“';
      newBlock.caption = 'Jméno autora citátu';
    } else if (type === 'heading') {
      newBlock.value = 'Podnadpis článku';
    } else if (type === 'paragraph') {
      newBlock.value = 'Klikněte sem a začněte psát nový odstavec...';
    }
    setNewBlocks([...newBlocks, newBlock]);
  };

  const updateBlock = (id, fields) => {
    setNewBlocks(newBlocks.map(b => b.id === id ? { ...b, ...fields } : b));
  };

  const deleteBlock = (id) => {
    setNewBlocks(newBlocks.filter(b => b.id !== id));
  };

  const moveBlock = (id, direction) => {
    const index = newBlocks.findIndex(b => b.id === id);
    if (index === -1) return;
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= newBlocks.length) return;
    
    const updated = [...newBlocks];
    const temp = updated[index];
    updated[index] = updated[newIdx];
    updated[newIdx] = temp;
    setNewBlocks(updated);
  };

  const handleImageUpload = (blockId, file) => {
    compressAndUploadImage(file, (compressedData) => {
      updateBlock(blockId, compressedData);
    });
  };

  const handleAddArticle = (e) => {
    e.preventDefault();
    if (!newTitle || !newExcerpt || newBlocks.length === 0) return;

    const isImmediate = publishImmediately;
    const finalDate = isImmediate 
      ? new Date().toLocaleDateString('cs-CZ') 
      : new Date(publishDate + 'T' + (publishTime || '12:00')).toLocaleDateString('cs-CZ');
    const finalTime = isImmediate 
      ? new Date().toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' }) 
      : (publishTime || '12:00');
    
    const simulatedTimeMs = new Date(simulatedTime).getTime();
    const publishTimestamp = isImmediate 
      ? simulatedTimeMs - 60000
      : new Date(publishDate + 'T' + (publishTime || '12:00')).getTime();

    if (editingArticleId) {
      setArticles(articles.map(art => art.id === editingArticleId ? {
        ...art,
        title: newTitle,
        excerpt: newExcerpt,
        content: buildContentFromBlocks(newBlocks),
        blocks: newBlocks,
        author: newAuthor || "Redakce",
        category: newCategory,
        image: newImage,
        date: finalDate,
        time: finalTime,
        publishTimestamp: publishTimestamp,
        scheduled: !isImmediate,
        audioUrl: newAudioUrl || null,
        audioDuration: newAudioUrl ? newAudioDuration : null
      } : art));
      
      triggerToast('Článek byl úspěšně aktualizován!');
      setEditingArticleId(null);
    } else {
      const newArt = {
        id: Date.now(),
        title: newTitle,
        excerpt: newExcerpt,
        content: buildContentFromBlocks(newBlocks),
        blocks: newBlocks,
        author: newAuthor || "Redakce",
        date: finalDate,
        time: finalTime,
        publishTimestamp: publishTimestamp,
        scheduled: !isImmediate,
        category: newCategory,
        image: newImage || "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
        views: Math.floor(Math.random() * 50) + 1,
        audioUrl: newAudioUrl || null,
        audioDuration: newAudioUrl ? newAudioDuration : null
      };

      setArticles([newArt, ...articles]);
      triggerToast(isImmediate ? 'Článek byl úspěšně vytvořen a publikován!' : 'Článek byl naplánován!');
    }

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
      { id: 1, type: 'paragraph', value: 'Vítejte v novém blokovém editoru. Můžete klikat na jednotlivé odstavce.' }
    ]);
  };

  const handleEditArticle = (art, setAdminSubTab) => {
    setEditingArticleId(art.id);
    setNewTitle(art.title);
    setNewAuthor(art.author);
    setNewCategory(art.category);
    setNewImage(art.image);
    setNewExcerpt(art.excerpt);
    setNewAudioUrl(art.audioUrl || '');
    setNewAudioDuration(art.audioDuration || '6:30');
    
    if (art.publishTimestamp) {
      const isFuture = art.publishTimestamp > Date.now();
      setPublishImmediately(!isFuture);
      if (isFuture) {
        const d = new Date(art.publishTimestamp);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        setPublishDate(`${yyyy}-${mm}-${dd}`);
        setPublishTime(`${hh}:${min}`);
      }
    } else {
      setPublishImmediately(true);
    }

    setNewBlocks(getArticleRenderedBlocks(art));
    if (setAdminSubTab) {
      setAdminSubTab('articles');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteArticle = (id) => {
    if (confirm('Opravdu chcete tento článek smazat?')) {
      setArticles(articles.filter(a => a.id !== id));
      if (editingArticleId === id) {
        setEditingArticleId(null);
      }
    }
  };

  return {
    articles,
    setArticles,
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
  };
}
