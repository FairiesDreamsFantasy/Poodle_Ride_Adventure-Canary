import { SoundContext } from '../../../../../../../../SoundContext';
import { createSlidingDoorGainCurve } from '../../General';
import { RED_EMERALD_DOOR_SFX_METRICS } from '../General';

/**
 * Play Red Emerald-and-Gold Decorated Sliding Door Open Action
 * Multi-layer acoustic synthesis: heavy gold track glide, low-end panel resonance, and emerald shimmer.
 */
export const playRedEmeraldSlidingDoorOpenAction = async (context: SoundContext, x: number = 0, y: number = 0, z: number = 0) => {
  const { ctx, sfxGain, createPanner } = context;
  const { duration, baseFrequency, volume } = RED_EMERALD_DOOR_SFX_METRICS;
  const now = ctx.currentTime;

  const panner = createPanner(x, y, z);
  const masterGain = createSlidingDoorGainCurve(ctx, duration, volume);

  // 1. Primary low-end body resonance oscillator (Sine)
  const oscPrimary = ctx.createOscillator();
  oscPrimary.type = 'sine';
  oscPrimary.frequency.setValueAtTime(baseFrequency, now);
  oscPrimary.frequency.exponentialRampToValueAtTime(baseFrequency * 1.45, now + duration);

  // 2. Harmonic overtone oscillator (Triangle) for rich gilded panel resonance
  const oscHarmonic = ctx.createOscillator();
  const harmonicGain = ctx.createGain();
  oscHarmonic.type = 'triangle';
  oscHarmonic.frequency.setValueAtTime(baseFrequency * 2, now);
  oscHarmonic.frequency.exponentialRampToValueAtTime(baseFrequency * 2.8, now + duration);
  harmonicGain.gain.setValueAtTime(0.25, now);
  harmonicGain.gain.linearRampToValueAtTime(0.05, now + duration);

  // 3. Emerald shimmer harmonic tone (Sine glissando)
  const oscShimmer = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  oscShimmer.type = 'sine';
  oscShimmer.frequency.setValueAtTime(880, now);
  oscShimmer.frequency.exponentialRampToValueAtTime(1100, now + duration * 0.6);
  shimmerGain.gain.setValueAtTime(0.001, now);
  shimmerGain.gain.linearRampToValueAtTime(0.08, now + 0.1);
  shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.7);

  // 4. Heavy track friction pink-noise
  const noise = ctx.createBufferSource();
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    data[i] = (b0 + b1 + b2 + white * 0.5) * 0.06;
  }
  noise.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(700, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(1400, now + duration);
  noiseFilter.Q.setValueAtTime(3.2, now);

  // Routing
  oscPrimary.connect(masterGain);
  oscHarmonic.connect(harmonicGain);
  harmonicGain.connect(masterGain);

  oscShimmer.connect(shimmerGain);
  shimmerGain.connect(masterGain);

  noise.connect(noiseFilter);
  noiseFilter.connect(masterGain);

  masterGain.connect(panner);
  panner.connect(sfxGain);

  // Playback
  oscPrimary.start(now);
  oscHarmonic.start(now);
  oscShimmer.start(now);
  noise.start(now);

  const stopTime = now + duration + 0.05;
  oscPrimary.stop(stopTime);
  oscHarmonic.stop(stopTime);
  oscShimmer.stop(stopTime);
  noise.stop(stopTime);
};
