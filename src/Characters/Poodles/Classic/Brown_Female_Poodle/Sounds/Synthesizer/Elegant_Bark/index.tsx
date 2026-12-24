import { createClassicBarkPlayer } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Brown Female Poodle: Elegant Bark Synthesizer
 * Warm amber classic timbre (640Hz / 590Hz Classic_A, 410Hz->220Hz BOW)
 */
export const ELEGANT_BARK_BROWN_FEMALE = 'Classic Elegant Bark (A) - Warm Chocolate Resonance';

export const playElegantBark = createClassicBarkPlayer({
  primaryHz: 640,
  secondaryHz: 590,
  bowStartHz: 410,
  bowEndHz: 220,
  bowCutoffHz: 510,
  waveform: 'sawtooth',
  bowWaveform: 'triangle',
  primaryVolume: 0.54,
  secondaryVolume: 0.43,
});
