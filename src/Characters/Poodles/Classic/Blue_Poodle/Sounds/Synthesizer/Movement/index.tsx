import { createClassicMovementSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Blue Poodle: Movement Synthesizer
 * Crisp frost-toned resonance across all 6 gaits and jumps.
 */
const movement = createClassicMovementSuite({
  gallopHz: [59, 55, 50],
  canterHz: [61, 57, 53],
  trotHz: [67, 63],
  walkHz: [52, 47],
  slowWalkHz: [49, 45],
  verySlowWalkHz: [46, 42],
  grassBandHz: [1520, 960],
  jumpHz: [235, 555],
  runningJumpHz: [205, 675],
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

export const playClassicBluePoodleGallop = movement.playGallop;
export const playClassicBluePoodleCanter = movement.playCanter;
export const playClassicBluePoodleTrot = movement.playTrot;
export const playClassicBluePoodleWalk = movement.playWalk;
export const playClassicBluePoodleSlowWalk = movement.playSlowWalk;
export const playClassicBluePoodleVerySlowWalk = movement.playVerySlowWalk;
export const playClassicBluePoodleJumpSound = movement.playJumpSound;
export const playClassicBluePoodleRunningJumpSound = movement.playRunningJumpSound;
