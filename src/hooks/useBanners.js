import { useState, useEffect } from 'react';
import { initialBanners } from '../mockData';

export default function useBanners() {
  const [banners, setBanners] = useState(() => {
    const saved = localStorage.getItem('i_banners');
    return saved ? JSON.parse(saved) : initialBanners;
  });

  useEffect(() => {
    localStorage.setItem('i_banners', JSON.stringify(banners));
  }, [banners]);

  const [selectedAdZone, setSelectedAdZone] = useState('sidebar-left');
  
  const activeAd = banners.find(b => b.position === selectedAdZone) || {
    name: "Žádná kampaň",
    imageUrl: "",
    targetUrl: "",
    active: false
  };

  const [editAdName, setEditAdName] = useState('');
  const [editAdImg, setEditAdImg] = useState('');
  const [editAdTarget, setEditAdTarget] = useState('');

  useEffect(() => {
    if (activeAd.imageUrl) {
      setEditAdName(activeAd.name);
      setEditAdImg(activeAd.imageUrl);
      setEditAdTarget(activeAd.targetUrl);
    } else {
      setEditAdName('');
      setEditAdImg('');
      setEditAdTarget('');
    }
  }, [selectedAdZone, banners]);

  const handleUpdateAd = (e) => {
    e.preventDefault();
    if (!editAdName || !editAdImg || !editAdTarget) return;

    const exists = banners.some(b => b.position === selectedAdZone);
    if (exists) {
      setBanners(banners.map(b => b.position === selectedAdZone ? {
        ...b,
        name: editAdName,
        imageUrl: editAdImg,
        targetUrl: editAdTarget,
        active: true
      } : b));
    } else {
      const newAd = {
        id: Date.now(),
        name: editAdName,
        imageUrl: editAdImg,
        targetUrl: editAdTarget,
        position: selectedAdZone,
        startDate: new Date().toISOString().split('T')[0],
        endDate: "2026-12-31",
        active: true
      };
      setBanners([...banners, newAd]);
    }
    alert(`Reklama pro zónu "${selectedAdZone}" byla úspěšně aktualizována!`);
  };

  const handleToggleAdActive = () => {
    setBanners(banners.map(b => b.position === selectedAdZone ? { ...b, active: !b.active } : b));
  };

  const getBannersByPosition = (pos) => banners.filter(b => b.active && b.position === pos);

  return {
    banners,
    setBanners,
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
  };
}
