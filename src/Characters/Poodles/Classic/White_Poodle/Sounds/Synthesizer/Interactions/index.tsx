import { createClassicInteractionSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic White Poodle: Interaction Sounds Synthesizer
 * Subtle vintage porcelain collar chimes & warm coat tactile brush resonance.
 */
const suite = createClassicInteractionSuite({
  petFilterRangeHz: [390, 290],
  collarChimeHz: [1850, 2300, 2780],
  leanFilterRangeHz: [580, 380],
});

export const playPetSound = suite.playPetSound;
export const playCollarGraspSound = suite.playCollarGraspSound;
export const playLeanForwardSound = suite.playLeanForwardSound;
export const playReturnUprightSound = suite.playReturnUprightSound;
