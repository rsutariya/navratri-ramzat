// ============================================================================
// NAVRATRI RAMZAT - YOUTUBE MUSIC PLAYLIST ENGINE WITH METADATA SYNC
// ============================================================================

import React, { useEffect, useRef } from 'react';

export default function YouTubeAudioEngine({
  playlistId = "PLEzI9t50392Y",
  isPlaying,
  volume,
  onTrackChange,
  onPlaylistLoaded,
  onTimeUpdate,
  onReady
}) {
  const playerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (playerRef.current) return;
      try {
        playerRef.current = new window.YT.Player('yt-hidden-player', {
          height: '1',
          width: '1',
          playerVars: {
            listType: 'playlist',
            list: playlistId,
            autoplay: 0,
            controls: 0,
            enablejsapi: 1,
            origin: window.location.origin
          },
          events: {
            onReady: (event) => {
              if (onReady) onReady(playerRef.current);
              updateTrackMetadata();
            },
            onStateChange: (event) => {
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === window.YT.PlayerState.PLAYING) {
                startProgressTimer();
                updateTrackMetadata();
              } else if (event.data === window.YT.PlayerState.ENDED) {
                stopProgressTimer();
              } else {
                stopProgressTimer();
              }
            }
          }
        });
      } catch (e) {
        console.warn("YouTube player init error:", e);
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      stopProgressTimer();
    };
  }, [playlistId]);

  const updateTrackMetadata = () => {
    if (!playerRef.current) return;
    try {
      let title = "";
      let artist = "Navratri Garba Ramzat";
      let duration = 240;
      let currentIndex = 0;

      if (typeof playerRef.current.getPlaylistIndex === 'function') {
        currentIndex = playerRef.current.getPlaylistIndex() || 0;
      }

      if (typeof playerRef.current.getVideoData === 'function') {
        const data = playerRef.current.getVideoData();
        if (data && data.title && data.title.trim()) {
          title = data.title;
          artist = data.author || "YouTube Music Playlist";
        }
      }

      if (typeof playerRef.current.getDuration === 'function') {
        const d = playerRef.current.getDuration();
        if (d && d > 0) duration = Math.floor(d);
      }

      if (onTrackChange) {
        onTrackChange({
          index: currentIndex,
          title: title,
          artist: artist,
          duration: duration
        });
      }
    } catch (e) {}
  };

  const startProgressTimer = () => {
    stopProgressTimer();
    timerRef.current = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function' && onTimeUpdate) {
        try {
          const curr = playerRef.current.getCurrentTime();
          onTimeUpdate(curr || 0);

          // Update duration continuously if available
          if (typeof playerRef.current.getDuration === 'function') {
            const d = playerRef.current.getDuration();
            if (d && d > 0 && onTrackChange) {
              const data = playerRef.current.getVideoData ? playerRef.current.getVideoData() : {};
              const index = playerRef.current.getPlaylistIndex ? playerRef.current.getPlaylistIndex() : 0;
              onTrackChange({
                index: index,
                title: data.title || "",
                artist: data.author || "Navratri Garba Ramzat",
                duration: Math.floor(d)
              });
            }
          }
        } catch (e) {}
      }
    }, 350);
  };

  const stopProgressTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Sync Play / Pause State
  useEffect(() => {
    if (!playerRef.current || typeof playerRef.current.playVideo !== 'function') return;
    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (e) {}
  }, [isPlaying]);

  // Sync Volume State
  useEffect(() => {
    if (!playerRef.current || typeof playerRef.current.setVolume !== 'function') return;
    try {
      playerRef.current.setVolume(Math.round(volume * 100));
    } catch (e) {}
  }, [volume]);

  return (
    <div style={{ position: 'fixed', bottom: -100, right: -100, pointerEvents: 'none', opacity: 0 }}>
      <div id="yt-hidden-player"></div>
    </div>
  );
}
