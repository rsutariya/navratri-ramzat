// ============================================================================
// NAVRATRI RAMZAT - FLOATING CAPSULE MUSIC PLAYER COMPONENT
// ============================================================================

import React from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

export default function MusicPlayer({
  currentTrack,
  isPlaying,
  currentTime,
  onPlayPause,
  onPrev,
  onNext,
  onSeek
}) {
  if (!currentTrack) return null;

  const duration = currentTrack.duration || 180;
  const progressPercent = Math.min(100, Math.max(0, (currentTime / duration) * 100));

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));
    const seekTime = Math.floor(percent * duration);
    if (onSeek) onSeek(seekTime);
  };

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="reference-player-container">
      <div className="floating-capsule-player">
        {/* Left: Thumbnail Artwork */}
        <div className={`capsule-artwork ${isPlaying ? 'playing' : ''}`}>
          🪔
        </div>

        {/* Center: Track Info & Interactive Progress Bar */}
        <div className="capsule-center-info">
          <div className="capsule-track-title">{currentTrack.title}</div>
          <div className="capsule-artist-name">{currentTrack.artist}</div>

          <div className="capsule-progress-row">
            <div
              className="capsule-progress-track"
              onClick={handleProgressClick}
              title="Click anywhere to seek song"
            >
              <div className="capsule-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="capsule-time-text">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>

        {/* Right: Playback Controls */}
        <div className="capsule-controls-right">
          <button className="capsule-btn-icon" onClick={onPrev} title="Previous Song">
            <SkipBack size={18} />
          </button>

          <button
            className="capsule-play-btn"
            onClick={onPlayPause}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={18} fill="#000" /> : <Play size={18} fill="#000" style={{ marginLeft: '2px' }} />}
          </button>

          <button className="capsule-btn-icon" onClick={onNext} title="Next Song">
            <SkipForward size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
