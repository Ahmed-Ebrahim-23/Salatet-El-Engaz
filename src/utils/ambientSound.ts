import type { AmbientTrackId } from './timerStorage';

export type ActiveAmbientTrack = Exclude<AmbientTrackId, 'off'>;

interface AmbientEngineState {
  ctx: AudioContext | null;
  masterGain: GainNode | null;
  source: AudioBufferSourceNode | null;
  lfo: OscillatorNode | null;
  lfoGain: GainNode | null;
  filter: BiquadFilterNode | null;
  currentTrack: ActiveAmbientTrack | null;
}

const state: AmbientEngineState = {
  ctx: null,
  masterGain: null,
  source: null,
  lfo: null,
  lfoGain: null,
  filter: null,
  currentTrack: null,
};

const BUFFER_DURATION_SECONDS = 4;

function getOrCreateContext(): AudioContext | null {
  try {
    if (state.ctx) {
      return state.ctx;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) {
      return null;
    }

    state.ctx = new AudioCtx();
    return state.ctx;
  } catch {
    return null;
  }
}

function createNoiseBuffer(
  ctx: AudioContext,
  kind: 'pink' | 'brown',
): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * BUFFER_DURATION_SECONDS);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const output = buffer.getChannelData(0);

  if (kind === 'pink') {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
  } else {
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      output[i] = lastOut * 2.4;
    }
  }

  // Crossfade loop ends slightly to avoid seam clicks
  const fadeSamples = Math.min(1024, Math.floor(length * 0.05));
  for (let i = 0; i < fadeSamples; i += 1) {
    const ratio = i / fadeSamples;
    const endIdx = length - fadeSamples + i;
    const blended = output[i] * ratio + output[endIdx] * (1 - ratio);
    output[i] = blended;
  }

  return buffer;
}

function teardownNodes(): void {
  try {
    if (state.lfo) {
      state.lfo.stop();
      state.lfo.disconnect();
    }
  } catch {
    // Ignore stop errors
  }

  try {
    if (state.lfoGain) {
      state.lfoGain.disconnect();
    }
  } catch {
    // Ignore disconnect errors
  }

  try {
    if (state.source) {
      state.source.stop();
      state.source.disconnect();
    }
  } catch {
    // Ignore stop errors
  }

  try {
    if (state.filter) {
      state.filter.disconnect();
    }
  } catch {
    // Ignore disconnect errors
  }

  try {
    if (state.masterGain) {
      state.masterGain.disconnect();
    }
  } catch {
    // Ignore disconnect errors
  }

  state.lfo = null;
  state.lfoGain = null;
  state.source = null;
  state.filter = null;
  state.masterGain = null;
  state.currentTrack = null;
}

export function startAmbient(
  track: ActiveAmbientTrack,
  volume: number,
): void {
  try {
    const ctx = getOrCreateContext();
    if (!ctx) {
      return;
    }

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }

    const clampedVolume = Math.min(1, Math.max(0, volume));

    if (state.currentTrack === track && state.masterGain) {
      setAmbientVolume(clampedVolume);
      return;
    }

    teardownNodes();

    const source = ctx.createBufferSource();
    source.buffer = createNoiseBuffer(
      ctx,
      track === 'brown' ? 'brown' : 'pink',
    );
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();
    const now = ctx.currentTime;

    if (track === 'rain') {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(0.6, now);
    } else if (track === 'brown') {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now);
      filter.Q.setValueAtTime(0.7, now);
    } else {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, now);
      filter.Q.setValueAtTime(1.1, now);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.12, now);
      lfoGain.gain.setValueAtTime(160, now);

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start(now);

      state.lfo = lfo;
      state.lfoGain = lfoGain;
    }

    const targetGain = clampedVolume * 0.45;
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(
      Math.max(0.0001, targetGain),
      now + 0.2,
    );

    source.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    source.start(now);

    state.source = source;
    state.filter = filter;
    state.masterGain = masterGain;
    state.currentTrack = track;
  } catch {
    // Ignore audio initialization failures
  }
}

export function setAmbientVolume(volume: number): void {
  try {
    if (!state.ctx || !state.masterGain) {
      return;
    }
    const clamped = Math.min(1, Math.max(0, volume));
    const targetGain = clamped * 0.45;
    const now = state.ctx.currentTime;
    state.masterGain.gain.cancelScheduledValues(now);
    state.masterGain.gain.setValueAtTime(state.masterGain.gain.value, now);
    state.masterGain.gain.linearRampToValueAtTime(
      Math.max(0.0001, targetGain),
      now + 0.12,
    );
  } catch {
    // Ignore volume update failures
  }
}

export function stopAmbient(): void {
  try {
    if (state.ctx && state.masterGain) {
      const now = state.ctx.currentTime;
      state.masterGain.gain.cancelScheduledValues(now);
      state.masterGain.gain.setValueAtTime(state.masterGain.gain.value, now);
      state.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.15);
    }
  } catch {
    // Ignore fade-out errors
  }

  teardownNodes();
}

export function resumeAmbientIfSuspended(): void {
  try {
    if (state.ctx && state.ctx.state === 'suspended' && state.currentTrack) {
      void state.ctx.resume().catch(() => undefined);
    }
  } catch {
    // Ignore resume errors
  }
}
