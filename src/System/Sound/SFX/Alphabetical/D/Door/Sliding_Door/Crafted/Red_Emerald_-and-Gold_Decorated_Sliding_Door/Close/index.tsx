import { SoundContext } from '../../../../../../../../SoundContext';
import { createSlidingDoorGainCurve } from '../../General';
import { RED_EMERALD_DOOR_SFX_METRICS } from '../General';

/**
 * Play Red Emerald-and-Gold Decorated Sliding Door Close Action
 * Multi-layer acoustic synthesis: decelerating gilded glide, low-end panel slowing,
 * followed by a rich cushioned latch thud and emerald resonance impact upon closure.
 */
export const playRedEmeraldSlidingDoorCloseAction = async (context: SoundContext, x: number = 0, y: number = 0, z: number = 0) => {
  const { ctx, sfxGain, createPanner } = context;
  const { duration, baseFrequency, volume } = RED_EMERALD_DOOR_SFX_METRICS;
  const now = ctx.currentTime;

  const panner = createPanner(x, y, z);
  const masterGain = createSlidingDoorGainCurve(ctx, duration, volume);

  // 1. Decelerating low-end body resonance oscillator (Sine)
  const oscPrimary = ctx.createOscillator();
  oscPrimary.type = 'sine';
  oscPrimary.frequency.setValueAtTime(baseFrequency * 1.45, now);
  oscPrimary.frequency.exponentialRampToValueAtTime(baseFrequency * 0.9, now + duration * 0.88);

  // 2. Harmonic slowing overtone (Triangle)
  const oscHarmonic = ctx.createOscillator();
  const harmonicGain = ctx.createGain();
  oscHarmonic.type = 'triangle';
  oscHarmonic.frequency.setValueAtTime(baseFrequency * 2.8, now);
  oscHarmonic.frequency.exponentialRampToValueAtTime(baseFrequency * 1.8, now + duration * 0.88);
  harmonicGain.gain.setValueAtTime(0.2, now);
  harmonicGain.gain.linearRampToValueAtTime(0.04, now + duration * 0.88);

  // 3. Decelerating track friction pink-noise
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
  noiseFilter.frequency.setValueAtTime(1300, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(450, now + duration * 0.9);
  noiseFilter.Q.setValueAtTime(3.0, now);

  // 4. Solid cushioned latch & emerald seal impact on full closure
  const impactTime = now + duration * 0.88;
  
  // Deep sub-thud (75Hz -> 40Hz)
  const oscImpactThud = ctx.createOscillator();
  const thudGain = ctx.createGain();
  oscImpactThud.type = 'sine';
  oscImpactThud.frequency.setValueAtTime(75, impactTime);
  oscImpactThud.frequency.exponentialRampToValueAtTime(35, impactTime + 0.18);
  thudGain.gain.setValueAtTime(0.001, now);
  thudGain.gain.setValueAtTime(0.35, impactTime);
  thudGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.18);

  // Mechanical latch engagement click (580Hz)
  const oscLatch = ctx.createOscillator();
  const latchGain = ctx.createGain();
  oscLatch.type = 'triangle';
  oscLatch.frequency.setValueAtTime(580, impactTime);
  oscLatch.frequency.exponentialRampToValueAtTime(220, impactTime + 0.08);
  latchGain.gain.setValueAtTime(0.001, now);
  latchGain.gain.setValueAtTime(0.2, impactTime);
  latchGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.08);

  // Emerald resonance chime decay (1050Hz)
  const oscEmeraldSeal = ctx.createOscillator();
  const sealGain = ctx.createGain();
  oscEmeraldSeal.type = 'sine';
  oscEmeraldSeal.frequency.setValueAtTime(1050, impactTime);
  sealGain.gain.setValueAtTime(0.001, now);
  sealGain.gain.setValueAtTime(0.12, impactTime);
  sealGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.15);

  // Routing
  oscPrimary.connect(masterGain);
  oscHarmonic.connect(harmonicGain);
  harmonicGain.connect(masterGain);

  noise.connect(noiseFilter);
  noiseFilter.connect(masterGain);

  oscImpactThud.connect(thudGain);
  thudGain.connect(masterGain);

  oscLatch.connect(latchGain);
  latchGain.connect(masterGain);

  oscEmeraldSeal.connect(sealGain);
  sealGain.connect(masterGain);

  masterGain.connect(panner);
  panner.connect(sfxGain);

  // Playback
  oscPrimary.start(now);
  oscHarmonic.start(now);
  noise.start(now);
  oscImpactThud.start(impactTime);
  oscLatch.start(impactTime);
  oscEmeraldSeal.start(impactTime);

  const stopTime = now + duration + 0.2;
  oscPrimary.stop(stopTime);
  oscHarmonic.stop(stopTime);
  noise.stop(stopTime);
  oscImpactThud.stop(impactTime + 0.2);
  oscLatch.stop(impactTime + 0.1);
  oscEmeraldSeal.stop(impactTime + 0.2);
};
