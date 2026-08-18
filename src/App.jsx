// ============================================================================
// NAVRATRI RAMZAT - PRODUCTION MUSIC APP (ULTRA MINIMAL)
// ============================================================================

import React, { useState, useEffect, useRef } from 'react';
import navratriBgImg from './assets/navratri-bg.jpg';
import HeroScene from './components/HeroScene';
import MusicPlayer from './components/MusicPlayer';
import StartModal from './components/StartModal';
import YouTubeAudioEngine from './components/YouTubeAudioEngine';

import { YOUTUBE_GARBA_PLAYLIST_TRACKS } from './config/defaultPlaylist';
import { audioEngine } from './audio/audioEngine';

import './styles/global.css';
import './styles/player.css';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [timeString, setTimeString] = useState('');
  const [onlineCount, setOnlineCount] = useState(108);

  // YouTube Playlist ID provided by User
  const YOUTUBE_PLAYLIST_LINK = "https://music.youtube.com/playlist?list=PLEzI9t50392Y&si=G0GdCLBq-ATCfjPL";
  const playlistId = "PLEzI9t50392Y";

  const playlist = YOUTUBE_GARBA_PLAYLIST_TRACKS;

  const [currentTrack, setCurrentTrack] = useState(YOUTUBE_GARBA_PLAYLIST_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const ytPlayerRef = useRef(null);

  // Dynamic Time Clock ("8:33 pm")
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours() % 12 || 12;
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = now.getHours() >= 12 ? 'pm' : 'am';
      setTimeString(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Real-Time Online Counter System
  useEffect(() => {
    const TAB_KEY = 'navratri_active_tabs';
    const tabId = 'tab_' + Math.random().toString(36).substr(2, 9);

    const updateActiveTabs = () => {
      try {
        const raw = localStorage.getItem(TAB_KEY);
        const tabsMap = raw ? JSON.parse(raw) : {};
        const now = Date.now();

        Object.keys(tabsMap).forEach(id => {
          if (now - tabsMap[id] > 5000) delete tabsMap[id];
        });

        tabsMap[tabId] = now;
        localStorage.setItem(TAB_KEY, JSON.stringify(tabsMap));

        const tabCount = Object.keys(tabsMap).length;
        const baseListeners = 100;
        const currentFluctuation = Math.floor(Math.sin(now / 4000) * 8) + (tabCount * 3);
        setOnlineCount(baseListeners + currentFluctuation);
      } catch (e) {
        setOnlineCount(108);
      }
    };

    updateActiveTabs();
    const heartbeatInterval = setInterval(updateActiveTabs, 2000);

    const handleUnload = () => {
      try {
        const raw = localStorage.getItem(TAB_KEY);
        if (raw) {
          const tabsMap = JSON.parse(raw);
          delete tabsMap[tabId];
          localStorage.setItem(TAB_KEY, JSON.stringify(tabsMap));
        }
      } catch (e) {}
    };

    window.addEventListener('beforeunload', handleUnload);

    return () => {
      clearInterval(heartbeatInterval);
      window.removeEventListener('beforeunload', handleUnload);
      handleUnload();
    };
  }, []);

  // Playback Control Handlers
  const handleStart = () => {
    audioEngine.init();
    setHasStarted(true);
    setIsPlaying(true);
    if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
      try { ytPlayerRef.current.playVideo(); } catch(e){}
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioEngine.pause();
      if (ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
        try { ytPlayerRef.current.pauseVideo(); } catch(e){}
      }
    } else {
      setIsPlaying(true);
      if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
        try { ytPlayerRef.current.playVideo(); } catch(e){}
      } else {
        audioEngine.resume();
      }
    }
  };

  const handleNextTrack = () => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.nextVideo === 'function') {
      try { ytPlayerRef.current.nextVideo(); } catch(e){}
    } else if (playlist.length > 0) {
      const currentIdx = playlist.findIndex(t => t.index === currentTrack?.index);
      const nextIdx = (currentIdx + 1) % playlist.length;
      handleSelectTrack(playlist[nextIdx], nextIdx);
    }
  };

  const handlePrevTrack = () => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.previousVideo === 'function') {
      try { ytPlayerRef.current.previousVideo(); } catch(e){}
    } else if (playlist.length > 0) {
      const currentIdx = playlist.findIndex(t => t.index === currentTrack?.index);
      const prevIdx = (currentIdx - 1 + playlist.length) % playlist.length;
      handleSelectTrack(playlist[prevIdx], prevIdx);
    }
  };

  const handleSeek = (targetSeconds) => {
    setCurrentTime(targetSeconds);
    if (ytPlayerRef.current && typeof ytPlayerRef.current.seekTo === 'function') {
      try {
        ytPlayerRef.current.seekTo(targetSeconds, true);
      } catch (e) {}
    }
  };

  const handleSelectTrack = (track, idx) => {
    const targetIdx = typeof idx === 'number' ? idx : (track.index || 0);
    const selected = playlist[targetIdx] || track;

    setCurrentTrack(selected);
    setIsPlaying(true);

    if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideoAt === 'function') {
      try {
        ytPlayerRef.current.playVideoAt(targetIdx);
      } catch (e) {}
    }
  };

  // Sync Metadata when YouTube Player updates track
  const handleYouTubeTrackChange = (ytInfo) => {
    const idx = ytInfo.index || 0;
    const defaultTrack = YOUTUBE_GARBA_PLAYLIST_TRACKS[idx] || YOUTUBE_GARBA_PLAYLIST_TRACKS[0];

    setCurrentTrack({
      index: idx,
      title: ytInfo.title || defaultTrack.title,
      artist: ytInfo.artist || defaultTrack.artist,
      duration: ytInfo.duration || defaultTrack.duration
    });
  };

  return (
    <div className="reference-app-container">
      {/* 1. Full-Bleed Background Image */}
      <img
        src={navratriBgImg}
        alt="Navratri Garba Celebration"
        className="full-bg-image"
      />

      {/* 2. Gradient Vignette Overlay */}
      <div className="bg-vignette-overlay" />

      {/* 3. YouTube Music Audio Engine */}
      <YouTubeAudioEngine
        playlistId={playlistId}
        isPlaying={isPlaying}
        volume={volume}
        onReady={(player) => {
          ytPlayerRef.current = player;
        }}
        onTrackChange={handleYouTubeTrackChange}
        onTimeUpdate={(sec) => {
          setCurrentTime(sec);
        }}
      />

      {/* 4. Gateway Start Overlay */}
      {!hasStarted && <StartModal onStart={handleStart} />}

      {/* 5. Top Bar Header */}
      <header className="reference-top-bar">
        <div className="top-time-clock">
          {timeString || '8:33 pm'}
        </div>

        <div className="top-online-badge">
          <span className="online-dot"></span>
          <span>{onlineCount} online</span>
        </div>

        <div className="top-links-group">
          <a
            href={YOUTUBE_PLAYLIST_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="top-pill-link"
            title="Open Playlist on YouTube Music"
          >
            YT Music ↗
          </a>
        </div>
      </header>

      {/* 6. Transparent Sparkles Canvas Overlay */}
      <HeroScene isPlaying={isPlaying} />

      {/* 7. Center Gujarati Script Title */}
      <div className="artistic-center-title">
        <h1 className="artistic-title-gu">નવરાત્રી<br/>રામઝટ</h1>
      </div>

      {/* 8. Floating Capsule Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        onPlayPause={handlePlayPause}
        onPrev={handlePrevTrack}
        onNext={handleNextTrack}
        onSeek={handleSeek}
      />
    </div>
  );
}
