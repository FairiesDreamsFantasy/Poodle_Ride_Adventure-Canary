import { createClassicBarkPlayer } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Blue Poodle: Elegant Bark Synthesizer
 * Crisp frost-sapphire timbre (740Hz / 685Hz Classic_A, 480Hz->270Hz BOW)
 */
export const ELEGANT_BARK_BLUE = 'Classic Elegant Bark (A) - Crisp Frost Resonance';

export const playElegantBark = createClassicBarkPlayer({
  primaryHz: 740,
  secondaryHz: 685,
  bowStartHz: 480,
  bowEndHz: 270,
  bowCutoffHz: 610,
  waveform: 'sawtooth',
  bowWaveform: 'triangle',
  primaryVolume: 0.5438,
  secondaryVolume: 0.4352,
});
