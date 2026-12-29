import { SoundContext } from '../../../../../../../../SoundContext';
import { SCIENTIFIC_SLIDING_DOOR_VOLUME, createSlidingDoorGainCurve } from '../../General';
import { RAINBOW_GLASS_DOOR_METRICS } from '../General';

export const playRainbowGlassSlidingDoorCloseAction = async (context: SoundContext, x: number = 0, y: number = 0, z: number = 0) => {
  const { ctx, sfxGain, createPanner } = context;
  const { duration, baseFrequency } = RAINBOW_GLASS_DOOR_METRICS;
  const volume = SCIENTIFIC_SLIDING_DOOR_VOLUME;

  const panner = createPanner(x, y, z);
  const masterGain = createSlidingDoorGainCurve(ctx, duration, volume);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFrequency * 1.6, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(baseFrequency, ctx.currentTime + duration);

  const noise = ctx.createBufferSource();
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.06;
  }
  noise.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.setValueAtTime(1400, ctx.currentTime);
  noiseFilter.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + duration);

  osc.connect(masterGain);
  noise.connect(noiseFilter);
  noiseFilter.connect(masterGain);
  masterGain.connect(panner);
  panner.connect(sfxGain);

  osc.start();
  noise.start();
  osc.stop(ctx.currentTime + duration + 0.05);
  noise.stop(ctx.currentTime + duration + 0.05);
};
