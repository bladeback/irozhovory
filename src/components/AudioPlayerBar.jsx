import React from 'react';
import { Play, Pause, X, Volume2 } from 'lucide-react';

export default function AudioPlayerBar({
  activeAudio,
  setActiveAudio,
  isPlaying,
  audioProgress,
  volume,
  audioRef,
  handleBarPlayPause,
  handleVolumeChange,
  handleProgressBarClick
}) {
  if (!activeAudio) return null;

  return (
    <div className="audio-player-bar">
      <div className="player-inner">
        <div className="player-track-info">
          <img src={activeAudio.image} alt={activeAudio.title} className="player-cover" />
          <div className="player-title-box">
            <div className="player-title">{activeAudio.title}</div>
            <div className="player-author">{activeAudio.author} • Audioverze</div>
          </div>
        </div>

        <div className="player-controls">
          <button className="ctrl-btn play-pause" onClick={handleBarPlayPause} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
          </button>

          <div className="progress-container">
            <span>
              {audioRef.current ? `${Math.floor(audioRef.current.currentTime / 60)}:${String(Math.floor(audioRef.current.currentTime % 60)).padStart(2, '0')}` : '0:00'}
            </span>
            <div className="progress-bar" onClick={handleProgressBarClick}>
              <div className="progress-fill" style={{ width: `${audioProgress}%` }}></div>
            </div>
            <span>{activeAudio.audioDuration}</span>
          </div>
        </div>

        <div className="player-right">
          <div className="volume-box">
            <Volume2 size={16} />
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={volume}
              onChange={handleVolumeChange}
              style={{ width: '80px', accentColor: 'var(--text-primary)', cursor: 'pointer' }}
            />
          </div>
          <button className="ctrl-btn" onClick={() => setActiveAudio(null)} title="Zavřít přehrávač" style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
