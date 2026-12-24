import { createClassicMovementSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Brown Female Poodle: Movement Synthesizer
 * Deep velvet-warm hoof/paw resonance across all 6 gaits and jumps.
 */
const movement = createClassicMovementSuite({
  gallopHz: [53, 49, 44],
  canterHz: [55, 51, 47],
  trotHz: [61, 57],
  walkHz: [46, 41],
  slowWalkHz: [43, 39],
  verySlowWalkHz: [40, 36],
  grassBandHz: [1320, 840],
  jumpHz: [205, 485],
  runningJumpHz: [175, 595],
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

export const playClassicBrownFemalePoodleGallop = movement.playGallop;
export const playClassicBrownFemalePoodleCanter = movement.playCanter;
export const playClassicBrownFemalePoodleTrot = movement.playTrot;
export const playClassicBrownFemalePoodleWalk = movement.playWalk;
export const playClassicBrownFemalePoodleSlowWalk = movement.playSlowWalk;
export const playClassicBrownFemalePoodleVerySlowWalk = movement.playVerySlowWalk;
export const playClassicBrownFemalePoodleJumpSound = movement.playJumpSound;
export const playClassicBrownFemalePoodleRunningJumpSound = movement.playRunningJumpSound;
