// ============================================================================
// NAVRATRI RAMZAT - SILENT AUDIO CONTEXT FOR YOUTUBE PLAYER
// Prevents any unwanted background synth beeps or procedural noise
// ============================================================================

class GarbaAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.currentTime = 0;
    this.onTrackEndedCallback = null;
    this.onTimeUpdateCallback = null;
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1.0;
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {}
  }

  ensureContextState() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTrack() {
    this.ensureContextState();
    this.isPlaying = true;
  }

  pause() {
    this.isPlaying = false;
  }

  resume() {
    this.ensureContextState();
    this.isPlaying = true;
  }

  seek() {}

  setMusicVolume() {}

  triggerDandiyaClash() {}

  getAnalyserData() {
    return new Uint8Array(64);
  }
}

export const audioEngine = new GarbaAudioEngine();
