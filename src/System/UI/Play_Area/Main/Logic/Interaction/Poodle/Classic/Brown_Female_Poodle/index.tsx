import { createClassicPoodleInteractionHandlers } from '../General';

const handlers = createClassicPoodleInteractionHandlers({
  barkMessage: 'The classic brown female poodle barks warmly and elegantly.',
  petMessage: "Petting a brown female poodle's warm chocolate head from her amber tiara to her neck.",
  spankedPetMessage: "Gently comforting your classic brown female poodle's rich chocolate coat.",
  leanForwardMessage: "You leaned towards a brown female poodle's warm head.",
  returnUprightMessage: 'You return back to upright position.',
  collarGraspMessage: 'Grasping the gold collar with warm bronze diamond accents.',
  collarReleaseMessage: 'Returning hands to default position.',
});

export const handleClassicBrownFemalePoodleBark = handlers.handleBark;
export const handleClassicBrownFemalePoodlePet = handlers.handlePet;
export const handleClassicBrownFemalePoodleLean = handlers.handleLean;
export const handleClassicBrownFemalePoodleCollar = handlers.handleCollar;
