import { createClassicInteractionSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Lavender Poodle: Interaction Synthesizer
 * Pearl-violet collar chimes & velvety pastel fur tactile brushing acoustics.
 */
const interactions = createClassicInteractionSuite({
  petFilterRangeHz: [460, 340],
  collarChimeHz: [2220, 2760, 3320],
  leanFilterRangeHz: [660, 445],
});

export const playPetSound = interactions.playPetSound;
export const playCollarGraspSound = interactions.playCollarGraspSound;
export const playLeanForwardSound = interactions.playLeanForwardSound;
export const playReturnUprightSound = interactions.playReturnUprightSound;
