import { createClassicMovementSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Lavender Poodle: Movement Synthesizer
 * Lyrical pastel-harmonic resonance across all 6 gaits and jumps.
 */
const movement = createClassicMovementSuite({
  gallopHz: [61, 57, 52],
  canterHz: [63, 59, 55],
  trotHz: [69, 65],
  walkHz: [54, 49],
  slowWalkHz: [51, 47],
  verySlowWalkHz: [48, 44],
  grassBandHz: [1600, 1020],
  jumpHz: [248, 580],
  runningJumpHz: [218, 700],
  waveform: 'triangle',
});

export const playGallop = movement.playGallop;
export const playCanter = movement.playCanter;
export const playTrot = movement.playTrot;
export const playWalk = movement.playWalk;
export const playSlowWalk = movement.playSlowWalk;
export const playVerySlowWalk = movement.playVerySlowWalk;
export const playJumpSound = movement.playJumpSound;
export const playRunningJumpSound = movement.playRunningJumpSound;

export const playClassicLavenderPoodleGallop = movement.playGallop;
export const playClassicLavenderPoodleCanter = movement.playCanter;
export const playClassicLavenderPoodleTrot = movement.playTrot;
export const playClassicLavenderPoodleWalk = movement.playWalk;
export const playClassicLavenderPoodleSlowWalk = movement.playSlowWalk;
export const playClassicLavenderPoodleVerySlowWalk = movement.playVerySlowWalk;
export const playClassicLavenderPoodleJumpSound = movement.playJumpSound;
export const playClassicLavenderPoodleRunningJumpSound = movement.playRunningJumpSound;
