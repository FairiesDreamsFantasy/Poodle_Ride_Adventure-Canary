import { createClassicPoodleInteractionHandlers } from '../General';

const handlers = createClassicPoodleInteractionHandlers({
  barkMessage: 'The classic blue poodle barks clearly and elegantly.',
  petMessage: "Petting a blue poodle's soft frost-blue fur from her sapphire tiara to her neck.",
  spankedPetMessage: "Gently soothing your classic blue poodle's ethereal frost coat.",
  leanForwardMessage: "You leaned towards a blue poodle's warm head.",
  returnUprightMessage: 'You return back to upright position.',
  collarGraspMessage: 'Grasping the silver collar with ice-blue diamond accents.',
  collarReleaseMessage: 'Returning hands to default position.',
});

export const handleClassicBluePoodleBark = handlers.handleBark;
export const handleClassicBluePoodlePet = handlers.handlePet;
export const handleClassicBluePoodleLean = handlers.handleLean;
export const handleClassicBluePoodleCollar = handlers.handleCollar;
