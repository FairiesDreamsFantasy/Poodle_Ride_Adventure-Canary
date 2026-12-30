import { createClassicPoodleInteractionHandlers } from '../General';

const handlers = createClassicPoodleInteractionHandlers({
  barkMessage: 'The classic lavender poodle barks melodically and elegantly.',
  petMessage: "Petting a lavender poodle's pastel coat from her amethyst tiara to her neck.",
  spankedPetMessage: "Gently comforting your classic lavender poodle's soft pastel coat.",
  leanForwardMessage: "You leaned towards a lavender poodle's warm head.",
  returnUprightMessage: 'You return back to upright position.',
  collarGraspMessage: 'Grasping the violet collar with pearl-white diamond accents.',
  collarReleaseMessage: 'Returning hands to default position.',
});

export const handleClassicLavenderPoodleBark = handlers.handleBark;
export const handleClassicLavenderPoodlePet = handlers.handlePet;
export const handleClassicLavenderPoodleLean = handlers.handleLean;
export const handleClassicLavenderPoodleCollar = handlers.handleCollar;
