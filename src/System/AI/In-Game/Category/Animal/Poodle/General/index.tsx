import * as CraftedAI from '@/src/System/AI/In-Game/Category/Animal/Poodle/Crafted/General';
import * as ClassicAI from '@/src/System/AI/In-Game/Category/Animal/Poodle/Classic/General';

export * from '@/src/System/AI/In-Game/Category/Animal/Poodle/Crafted/index.tsx';
export * from '@/src/System/AI/In-Game/Category/Animal/Poodle/Classic/index.tsx';

export const handlePoodleAboutAI = (
  id: string,
  speak: (t: string, l?: string) => void
): void => {
  switch (id) {
    case 'abigay_rose_kone':
      CraftedAI.handleAbigayRoseKoneAboutAI(speak);
      break;
    case 'anninne_amelia_rose_julisus':
      CraftedAI.handleAnninneAmeliaRoseJulisusAboutAI(speak);
      break;
    case 'dymond_daisy_qin_reynolds':
      CraftedAI.handleDymondDaisyQinReynoldsAboutAI(speak);
      break;
    case 'abigail_marigold_kenyatta':
      CraftedAI.handleAbigailMarigoldKenyattaAboutAI(speak);
      break;
    case 'white_poodle':
    case 'classic_white_poodle':
      ClassicAI.handleClassicWhitePoodleAboutAI(speak);
      break;
    case 'brown_female_poodle':
    case 'classic_brown_female_poodle':
      ClassicAI.handleClassicBrownFemalePoodleAboutAI(speak);
      break;
    case 'blue_poodle':
    case 'classic_blue_poodle':
      ClassicAI.handleClassicBluePoodleAboutAI(speak);
      break;
    case 'lavender_poodle':
    case 'classic_lavender_poodle':
      ClassicAI.handleClassicLavenderPoodleAboutAI(speak);
      break;
    default:
      speak('A majestic poodle companion.', 'EN_US');
      break;
  }
};
