// ============================================================================
// NAVRATRI RAMZAT - PROCEDURAL SOUND EFFECTS SYNTHESIZER
// Uses Web Audio API to create authentic Dandiya stick clashes and Dhol strikes
// ============================================================================

export function playDandiyaClashSound(audioCtx, gainNode) {
  if (!audioCtx || audioCtx.state !== 'running') return;

  const now = audioCtx.currentTime;

  // 1. High-frequency metallic/hard-wood click (Sine sweep + Noise)
  const clickOsc = audioCtx.createOscillator();
  const clickGain = audioCtx.createGain();

  clickOsc.type = 'triangle';
  clickOsc.frequency.setValueAtTime(2400, now);
  clickOsc.frequency.exponentialRampToValueAtTime(400, now + 0.08);

  clickGain.gain.setValueAtTime(0.7, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  clickOsc.connect(clickGain);
  clickGain.connect(gainNode || audioCtx.destination);

  clickOsc.start(now);
  clickOsc.stop(now + 0.09);

  // 2. Resonant wooden stick body pop
  const popOsc = audioCtx.createOscillator();
  const popGain = audioCtx.createGain();

  popOsc.type = 'sine';
  popOsc.frequency.setValueAtTime(850, now);
  popOsc.frequency.exponentialRampToValueAtTime(180, now + 0.12);

  popGain.gain.setValueAtTime(0.5, now);
  popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  popOsc.connect(popGain);
  popGain.connect(gainNode || audioCtx.destination);

  popOsc.start(now);
  popOsc.stop(now + 0.13);

  // 3. Crisp stick snap noise burst
  const bufferSize = audioCtx.sampleRate * 0.04;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.2));
  }

  const noiseSource = audioCtx.createBufferSource();
  noiseSource.buffer = noiseBuffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(3200, now);
  filter.Q.setValueAtTime(3, now);

  const noiseGain = audioCtx.createGain();
  noiseGain.gain.setValueAtTime(0.4, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

  noiseSource.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(gainNode || audioCtx.destination);

  noiseSource.start(now);
}

export function playDholStrikeSound(audioCtx, gainNode, isBass = true) {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const now = audioCtx.currentTime;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  if (isBass) {
    // Dhol Bass (Dagga)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.25);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
  } else {
    // Dhol Treble (Teeja)
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(650, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.12);

    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  }

  osc.connect(gain);
  gain.connect(gainNode || audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.3);
}
