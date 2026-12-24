import { createClassicInteractionSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Brown Female Poodle: Interaction Synthesizer
 * Warm amber/gold collar chimes & soft plush brushing acoustics.
 */
const interactions = createClassicInteractionSuite({
  petFilterRangeHz: [360, 260],
  collarChimeHz: [1720, 2150, 2600],
  leanFilterRangeHz: [540, 350],
});

export const playPetSound = interactions.playPetSound;
export const playCollarGraspSound = interactions.playCollarGraspSound;
export const playLeanForwardSound = interactions.playLeanForwardSound;
export const playReturnUprightSound = interactions.playReturnUprightSound;
