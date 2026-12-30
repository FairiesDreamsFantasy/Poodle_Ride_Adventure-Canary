import { createClassicBarkPlayer } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Lavender Poodle: Elegant Bark Synthesizer
 * Shimmering harmonic amethyst timbre (780Hz / 720Hz Classic_A, 505Hz->290Hz BOW)
 */
export const ELEGANT_BARK_LAVENDER = 'Classic Elegant Bark (A) - Shimmering Amethyst Resonance';

export const playElegantBark = createClassicBarkPlayer({
  primaryHz: 780,
  secondaryHz: 720,
  bowStartHz: 505,
  bowEndHz: 290,
  bowCutoffHz: 650,
  waveform: 'sawtooth',
  bowWaveform: 'triangle',
  primaryVolume: 0.5438,
  secondaryVolume: 0.4352,
});
