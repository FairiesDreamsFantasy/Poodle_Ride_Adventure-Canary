/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
/**
 * WHITE FOX SOUNDS
 * Preserved verbatim from Poodle Ride Adventure Beta
 * (AnimalSynthLogic.ts, ClassicSynth.ts, P_Sounds.ts, L_Sounds.ts, R_Sounds.ts).
 */

export type WhiteFoxGait =
  | 'Gallop'
  | 'Canter'
  | 'Trot'
  | 'Walk'
  | 'SlowWalk'
  | 'VerySlowWalk'
  | 'Scoot';

export function playClassicFoxYip(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  hasReverb: boolean = false
) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1200, now);
  osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start();
  osc.stop(now + 0.15);
}

function playThump(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  startTime: number,
  volume: number,
  freq: number,
  hasReverb: boolean,
  duration: number = 0.1
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, startTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, startTime + duration);
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start(startTime);
  osc.stop(startTime + duration);
}

function playGrassSwish(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  startTime: number,
  volume: number,
  hasReverb: boolean
) {
  const bufferSize = Math.floor(ctx.sampleRate * 0.15);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1500, startTime);
  filter.Q.setValueAtTime(1.5, startTime);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(volume * 0.5, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
  noise.connect(filter);
  filter.connect(gain);
  sfxConnector(gain, hasReverb);
  noise.start(startTime);
}

export function playWhiteFoxThumpAtTime(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  surfaceType: 'hard' | 'soft' | 'carpet',
  hasReverb: boolean,
  volumeScale: number = 1.0,
  time: number = ctx.currentTime
) {
  // Light, airy thumps (Beta AnimalSynthLogic)
  if (surfaceType === 'hard') {
    playThump(ctx, sfxConnector, time, 0.25 * volumeScale, 60, hasReverb, 0.08);
  } else {
    playGrassSwish(ctx, sfxConnector, time, 0.35 * volumeScale, hasReverb);
  }
}

export function playWhiteFoxThump(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  surfaceType: 'hard' | 'soft' | 'carpet',
  hasReverb: boolean,
  volumeScale: number = 1.0
) {
  playWhiteFoxThumpAtTime(ctx, sfxConnector, surfaceType, hasReverb, volumeScale, ctx.currentTime);
}

export function playWhiteFoxGait(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  surfaceType: 'hard' | 'soft' | 'carpet',
  hasReverb: boolean,
  gait: WhiteFoxGait
) {
  const now = ctx.currentTime;
  const patterns: Record<WhiteFoxGait, number[]> = {
    Gallop: [0, 0.08, 0.2],
    Canter: [0, 0.15],
    Trot: [0, 0.25],
    Walk: [0, 0.4],
    SlowWalk: [0],
    VerySlowWalk: [0, 0.15],
    Scoot: [0],
  };

  const pattern = patterns[gait] || [0];
  let volumeScale = 1.0;
  if (gait === 'Walk') volumeScale = 0.6;
  if (gait === 'Trot') volumeScale = 0.8;
  if (gait === 'SlowWalk') volumeScale = 0.4;
  if (gait === 'VerySlowWalk') volumeScale = 0.3;
  if (gait === 'Scoot') volumeScale = 0.5;
  if (gait === 'Gallop') volumeScale = 1.2;

  pattern.forEach((delay) => {
    playWhiteFoxThumpAtTime(ctx, sfxConnector, surfaceType, hasReverb, volumeScale, now + delay);
  });
}

export function playWhiteFoxJump(
  ctx: AudioContext,
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void,
  hasReverb: boolean,
  isRunning: boolean = false
) {
  playClassicFoxYip(ctx, sfxConnector, hasReverb);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  if (isRunning) {
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.3);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.3);
  } else {
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.2);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.2);
  }
}

export function playPetSound(
  ctx: AudioContext,
  sfxGain: GainNode,
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  volumeMultiplier: number = 1.0
) {
  const now = ctx.currentTime;
  const duration = 0.4;
  const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(400, now);
  filter.frequency.exponentialRampToValueAtTime(300, now + duration);
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.05 * volumeMultiplier, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  noise.start();
  noise.stop(now + duration);
}

export function playLeanForwardSound(
  ctx: AudioContext,
  sfxGain: GainNode,
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  volumeMultiplier: number = 1.0
) {
  const now = ctx.currentTime;
  const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.2), ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(600, now);
  filter.frequency.exponentialRampToValueAtTime(400, now + 0.2);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.04 * volumeMultiplier, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(createPanner(x, y, z)).connect(sfxGain);
  noise.start();
}

export function playReturnUprightSound(
  ctx: AudioContext,
  sfxGain: GainNode,
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  volumeMultiplier: number = 1.0
) {
  const now = ctx.currentTime;
  const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.15), ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(400, now);
  filter.frequency.exponentialRampToValueAtTime(600, now + 0.15);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.03 * volumeMultiplier, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(createPanner(x, y, z)).connect(sfxGain);
  noise.start();
}
