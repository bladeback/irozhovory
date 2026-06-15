import React from 'react';
import { LayoutDashboard, FileText, BookOpen, Sun, Moon } from 'lucide-react';

export default function Header({ 
  theme, 
  toggleTheme, 
  activeTab, 
  setActiveTab, 
  simulatedTime, 
  setSimulatedTime 
}) {
  return (
    <header className="header-glass">
      <div className="nav-container">
        <a href="#" className="logo" onClick={() => setActiveTab('magazine')}>
          i-rozhovory<span className="logo-dot"></span>
        </a>

        <nav className="nav-menu">
          <button 
            className={`nav-btn ${activeTab === 'magazine' ? 'active' : ''}`}
            onClick={() => setActiveTab('magazine')}
          >
            <BookOpen size={16} /> Magazín
          </button>
          <button 
            className={`nav-btn ${activeTab === 'pdf' ? 'active' : ''}`}
            onClick={() => setActiveTab('pdf')}
          >
            <FileText size={16} /> Tištěný časopis
          </button>
          <button 
            className={`nav-btn ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('admin');
              window.location.hash = '#admin';
            }}
          >
            <LayoutDashboard size={16} /> Administrace
          </button>
        </nav>

        <div className="nav-controls">
          {activeTab === 'admin' && (
            <div className="time-simulator-banner" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-tertiary)', padding: '6px 12px', borderRadius: '30px', fontSize: '12px' }}>
              <span role="img" aria-label="clock">⏰</span>
              <span style={{ fontWeight: '600' }}>Testovací čas:</span>
              <input 
                type="datetime-local" 
                value={simulatedTime}
                onChange={(e) => setSimulatedTime(e.target.value)}
                style={{ border: 'none', background: 'transparent', color: 'var(--text-primary)', outline: 'none', cursor: 'pointer', fontSize: '11px' }}
              />
              <button 
                type="button" 
                onClick={() => {
                  const tzoffset = (new Date()).getTimezoneOffset() * 60000;
                  setSimulatedTime((new Date(Date.now() - tzoffset)).toISOString().slice(0, 16));
                }}
                style={{ border: 'none', background: 'var(--bg-secondary)', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', cursor: 'pointer', fontWeight: 'bold', color: 'var(--text-primary)' }}
              >
                Reset
              </button>
            </div>
          )}

          <button className="theme-toggle" onClick={toggleTheme} title="Přepnout tmavý/světlý režim">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
