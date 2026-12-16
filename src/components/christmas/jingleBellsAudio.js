/* ==========================================================================
   SKIEZ DIGITAL — 10.0s Stereo Jingle Bells Chorus & Spherical Sleigh-Bell Engine
   Authentic 8-bar (32-beat) resolved Jingle Bells chorus in C Major paired with
   warm orchestral harmony and realistic spherical brass sleigh-bell pellet rattle.
   ========================================================================== */

let sharedCtx = null;
let cachedBuffer = null;
let bufferRenderPromise = null;

// Authentic, complete 8-bar (32-beat) Jingle Bells Chorus in C Major:
// "Jingle bells, jingle bells, jingle all the way!
//  Oh what fun it is to ride in a one-horse open sleigh!"
// Format: [melodyHz, beats, harmonyChordOrNull]
const JINGLE_SCORE = [
  // Bar 1: Jin-gle bells,
  [659.25, 1.0, [261.63, 329.63, 392.0]], // E5 (C major)
  [659.25, 1.0, null],                    // E5
  [659.25, 2.0, null],                    // E5
  // Bar 2: jin-gle bells,
  [659.25, 1.0, [261.63, 329.63, 392.0]], // E5 (C major)
  [659.25, 1.0, null],                    // E5
  [659.25, 2.0, null],                    // E5
  // Bar 3: jin-gle all the
  [659.25, 1.0, [261.63, 329.63, 392.0]], // E5 (C major)
  [783.99, 1.0, null],                    // G5
  [523.25, 1.5, null],                    // C5
  [587.33, 0.5, null],                    // D5
  // Bar 4: way!
  [659.25, 4.0, [261.63, 329.63, 392.0]], // E5 (C major)
  // Bar 5: Oh what fun it
  [698.46, 1.0, [174.61, 261.63, 349.23]], // F5 (F major)
  [698.46, 1.0, null],                     // F5
  [698.46, 1.5, null],                     // F5
  [698.46, 0.5, null],                     // F5
  // Bar 6: is to ride in a
  [698.46, 1.0, [261.63, 329.63, 392.0]],  // F5 (C major)
  [659.25, 1.0, null],                     // E5
  [659.25, 1.0, null],                     // E5
  [659.25, 0.5, null],                     // E5
  [659.25, 0.5, null],                     // E5
  // Bar 7: one-horse o-pen
  [783.99, 1.0, [196.0, 293.66, 392.0, 493.88]], // G5 (G7)
  [783.99, 1.0, null],                           // G5
  [698.46, 1.0, null],                           // F5
  [587.33, 1.0, null],                           // D5
  // Bar 8: sleigh!
  [523.25, 4.0, [261.63, 329.63, 392.0, 523.25]], // C5 (C major resolved finale)
];

// High-precision interpolated sine lookup table (clean audio, fast CPU)
const LUT_SIZE = 4096;
const LUT_MASK = LUT_SIZE - 1;
const SIN_LUT = new Float32Array(LUT_SIZE);
for (let i = 0; i < LUT_SIZE; i += 1) {
  SIN_LUT[i] = Math.sin((i / LUT_SIZE) * Math.PI * 2);
}

function fastSin(cycles) {
  const pos = (cycles - Math.floor(cycles)) * LUT_SIZE;
  const i0 = pos | 0;
  const frac = pos - i0;
  const a = SIN_LUT[i0 & LUT_MASK];
  const b = SIN_LUT[(i0 + 1) & LUT_MASK];
  return a + (b - a) * frac;
}

function getOrCreateAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx || sharedCtx.state === "closed") {
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

function buildStereoBufferSync() {
  if (cachedBuffer) return cachedBuffer;
  const ctx = getOrCreateAudioContext();
  if (!ctx) return null;

  const sampleRate = ctx.sampleRate || 44100;
  const totalSec = 10.0;
  const totalSamples = Math.floor(sampleRate * totalSec);
  const buffer = ctx.createBuffer(2, totalSamples, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);

  // Warm glockenspiel / celesta festive bell voice
  const renderBellNote = (freq, startSec, durSec) => {
    const startIdx = Math.max(0, Math.floor(startSec * sampleRate));
    const ringSec = Math.max(0.42, durSec * 1.35);
    const len = Math.min(totalSamples - startIdx, Math.floor(ringSec * sampleRate));
    if (len <= 0) return;

    const attackSamples = Math.max(1, Math.floor(0.014 * sampleRate));
    const decayRate = 4.2 / ringSec;
    const invSr = 1 / sampleRate;

    for (let i = 0; i < len; i += 1) {
      const dt = i * invSr;
      const att = i < attackSamples ? i / attackSamples : 1;
      const env = 0.25 * att * Math.exp(-dt * decayRate);
      const cyc = freq * dt;
      // Rich celesta timbre: pure fundamental + octave + fast-decaying 3rd bell shimmer
      const shimmer = dt < 0.14 ? fastSin(cyc * 3.0) * 0.08 * Math.exp(-dt * 22) : 0;
      const tone = fastSin(cyc) + fastSin(cyc * 2.0) * 0.16 + shimmer;
      const sample = tone * env;
      left[startIdx + i] += sample * 0.96;
      right[startIdx + i] += sample * 1.04;
    }
  };

  // Warm orchestral string chord accompaniment
  const renderChord = (freqs, startSec, durSec) => {
    const startIdx = Math.max(0, Math.floor(startSec * sampleRate));
    const len = Math.min(totalSamples - startIdx, Math.floor(durSec * sampleRate));
    if (len <= 0) return;

    const attackSamples = Math.max(1, Math.floor(0.09 * sampleRate));
    const decayRate = 2.6 / Math.max(0.35, durSec);
    const invSr = 1 / sampleRate;

    freqs.forEach((f, voiceIdx) => {
      const panL = voiceIdx % 2 === 0 ? 1.08 : 0.92;
      const panR = 2.0 - panL;
      for (let i = 0; i < len; i += 1) {
        const dt = i * invSr;
        const att = i < attackSamples ? i / attackSamples : 1;
        const env = 0.048 * att * Math.exp(-dt * decayRate);
        const val = (fastSin(f * dt) + fastSin(f * 2 * dt) * 0.06) * env;
        left[startIdx + i] += val * panL;
        right[startIdx + i] += val * panR;
      }
    });
  };

  // Hollow spherical brass sleigh bell with rattling metal pellet inside
  const BELL_PARTIALS = [
    { freq: 4320, gain: 0.036, rate: 42 },
    { freq: 5790, gain: 0.046, rate: 48 },
    { freq: 7460, gain: 0.034, rate: 56 },
    { freq: 9240, gain: 0.022, rate: 66 },
  ];

  const renderSphericalBellShake = (startSec, accent) => {
    const bounceOffsets = [0, 0.02, 0.044, 0.072];
    const bounceWeights = [1.0, 0.72, 0.5, 0.32];
    const invSr = 1 / sampleRate;

    bounceOffsets.forEach((offset, idx) => {
      const t = startSec + offset;
      if (t >= 9.6) return;

      const weight = accent * bounceWeights[idx];
      const startIdx = Math.max(0, Math.floor(t * sampleRate));
      const len = Math.min(totalSamples - startIdx, Math.floor(0.12 * sampleRate));
      if (len <= 0) return;

      const attackSamples = Math.max(1, Math.floor(0.002 * sampleRate));
      const pShift = 1 + (idx - 1.5) * 0.015;
      const panL = idx % 2 === 0 ? 1.1 : 0.9;
      const panR = 2.0 - panL;

      const f0 = BELL_PARTIALS[0].freq * pShift;
      const f1 = BELL_PARTIALS[1].freq * (pShift + 0.004);
      const f2 = BELL_PARTIALS[2].freq * (pShift + 0.008);
      const f3 = BELL_PARTIALS[3].freq * (pShift + 0.012);

      let seed = ((idx + 1) * 2654435761) >>> 0;

      for (let i = 0; i < len; i += 1) {
        const dt = i * invSr;
        const att = i < attackSamples ? i / attackSamples : 1;

        seed = (1664525 * seed + 1013904223) >>> 0;
        const white = (seed / 4294967295) * 2 - 1;
        const strike = dt < 0.022 ? white * 0.042 * Math.exp(-dt * 135) : 0;

        const ring =
          fastSin(f0 * dt) * BELL_PARTIALS[0].gain * Math.exp(-dt * BELL_PARTIALS[0].rate) +
          fastSin(f1 * dt) * BELL_PARTIALS[1].gain * Math.exp(-dt * BELL_PARTIALS[1].rate) +
          fastSin(f2 * dt) * BELL_PARTIALS[2].gain * Math.exp(-dt * BELL_PARTIALS[2].rate) +
          fastSin(f3 * dt) * BELL_PARTIALS[3].gain * Math.exp(-dt * BELL_PARTIALS[3].rate);

        const out = (ring + strike) * att * weight;
        left[startIdx + i] += out * panL;
        right[startIdx + i] += out * panR;
      }
    });
  };

  // Play all 32 beats smoothly across 10.0 seconds (~203 BPM joyful sleigh rhythm)
  const beatSec = 0.295;
  let cursor = 0.08;

  JINGLE_SCORE.forEach(([hz, beats, chord]) => {
    const dur = beats * beatSec;
    renderBellNote(hz, cursor, dur);
    if (chord) {
      // Sustain each chord cleanly for 4 beats (~1.25s) to support the phrase
      renderChord(chord, cursor, beatSec * 4.2);
    }
    cursor += dur;
  });

  // Natural rhythmic sleigh-bell trotting pulse accompanying all 8 bars
  let beatIdx = 0;
  for (let t = 0.08; t < 9.18; t += beatSec) {
    renderSphericalBellShake(t, beatIdx % 2 === 0 ? 1.05 : 0.65);
    // Subtle half-beat pellet rattle on upbeat
    if (beatIdx % 2 === 1 && t + beatSec * 0.5 < 9.15) {
      renderSphericalBellShake(t + beatSec * 0.5, 0.45);
    }
    beatIdx += 1;
  }

  // Smooth master envelope (0.14s fade-in, 1.05s natural fade-out at end of 10s)
  const fadeInEnd = Math.floor(0.14 * sampleRate);
  const fadeOutStart = Math.floor(8.85 * sampleRate);
  const fadeOutEnd = Math.floor(9.92 * sampleRate);
  const fadeOutSpan = Math.max(1, fadeOutEnd - fadeOutStart);

  for (let i = 0; i < totalSamples; i += 1) {
    let gain = 0.78;
    if (i < fadeInEnd) {
      gain *= i / fadeInEnd;
    } else if (i >= fadeOutEnd) {
      gain = 0;
    } else if (i > fadeOutStart) {
      gain *= 1 - (i - fadeOutStart) / fadeOutSpan;
    }
    left[i] = Math.tanh(left[i] * gain);
    right[i] = Math.tanh(right[i] * gain);
  }

  cachedBuffer = buffer;
  return cachedBuffer;
}

/**
 * Call synchronously inside user click/tap handlers so Chrome/Safari immediately
 * grants audio playback permission before launching the celebration.
 */
export function unlockChristmasAudio() {
  const ctx = getOrCreateAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  buildStereoBufferSync();
}

/**
 * Ensures the 10.0s stereo Jingle Bells buffer is pre-synthesized cleanly (~12ms).
 */
export function prepareJingleBellsBuffer() {
  if (cachedBuffer) return Promise.resolve(cachedBuffer);
  if (bufferRenderPromise) return bufferRenderPromise;

  bufferRenderPromise = Promise.resolve().then(() => buildStereoBufferSync());
  return bufferRenderPromise;
}

/**
 * Starts instant zero-delay, stutter-free 10s Jingle Bells playback synced to the intro.
 * Returns a cleanup stop() function with smooth fade-out.
 */
export function startJingleBellsPlayback() {
  const ctx = getOrCreateAudioContext();
  if (!ctx) return () => {};

  let stopped = false;
  let sourceNode = null;
  let playbackGain = null;

  const triggerStart = (buf) => {
    if (stopped || sourceNode || !buf || ctx.state !== "running") return;
    playbackGain = ctx.createGain();
    playbackGain.gain.setValueAtTime(0.95, ctx.currentTime);
    playbackGain.connect(ctx.destination);

    sourceNode = ctx.createBufferSource();
    sourceNode.buffer = buf;
    sourceNode.connect(playbackGain);
    sourceNode.start(0);
  };

  const buf = buildStereoBufferSync();

  const attemptResume = () => {
    if (stopped || sourceNode || !buf) return;
    ctx
      .resume()
      .then(() => {
        triggerStart(buf);
      })
      .catch(() => {});
  };

  if (buf && ctx.state === "running") {
    triggerStart(buf);
  } else if (buf) {
    attemptResume();
    window.addEventListener("pointerdown", attemptResume, { passive: true, once: true });
    window.addEventListener("touchstart", attemptResume, { passive: true, once: true });
    window.addEventListener("keydown", attemptResume, { once: true });
  }

  return () => {
    stopped = true;
    try {
      if (playbackGain && ctx.state === "running") {
        const now = ctx.currentTime;
        playbackGain.gain.setValueAtTime(playbackGain.gain.value, now);
        playbackGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
      }
      if (sourceNode) {
        sourceNode.stop(ctx.currentTime + 0.27);
      }
    } catch {
      // Ignore cleanup errors if already stopped
    }
  };
}
