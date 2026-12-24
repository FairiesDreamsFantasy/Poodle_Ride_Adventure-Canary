import { createClassicInteractionSuite } from '@/src/Characters/Poodles/Classic/General/ClassicSynthesizerFactory';

/**
 * Classic Blue Poodle: Interaction Synthesizer
 * Ice-silver collar chimes & cool sapphire-frost coat brushing resonance.
 */
const interactions = createClassicInteractionSuite({
  petFilterRangeHz: [430, 320],
  collarChimeHz: [2080, 2620, 3150],
  leanFilterRangeHz: [630, 420],
});

export const playPetSound = interactions.playPetSound;
export const playCollarGraspSound = interactions.playCollarGraspSound;
export const playLeanForwardSound = interactions.playLeanForwardSound;
export const playReturnUprightSound = interactions.playReturnUprightSound;
