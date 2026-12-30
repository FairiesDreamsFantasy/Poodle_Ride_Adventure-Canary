/** Fairy Rider Entry */
import { RiderCharacter } from '@/src/types';
import { RIDER_COLORS } from './Animations/Color_Palette';
import { RIDER_DESCRIPTION } from './Description';

export const FAIRY_RIDER: RiderCharacter = {
  id: 'fairy-rider',
  name: RIDER_DESCRIPTION.name,
  skinColor: RIDER_COLORS.skin,
  ethnicity: 'Black person',
  gender: 'male',
  hair: 'black hair',
  outfit: 'blue onesie',
  shoes: 'black shoes',
  height: '5 feet and 4 inches',
  heritage: 'Babylon-Free, Rastafarian',
  category: 'primary',
  isBabylonFree: true,
  isCompactRider: false,
  description: RIDER_DESCRIPTION.description,
  povSpec: {
    id: 'fairy-rider',
    name: 'Fairy-Rider',
    cameraHeightOffset: 64,
    eyeLevelOffset: 3.2,
    fieldOfView: 95,
    handsSkinColor: RIDER_COLORS.skin,
    handsSkinShadow: RIDER_COLORS.shadow,
    sleevesColor: RIDER_COLORS.onesie,
    sleevesShadow: RIDER_COLORS.accent,
    sleevePattern: 'vertical_lines',
    accentColor: RIDER_COLORS.accent,
    hairColor: '#000000',
    outfitBaseColor: RIDER_COLORS.onesie,
    shoeColor: '#000000',
    heightInches: 64,
    isCompactRider: false,
  },
};

export * from './Animations';
export * from './Description';
export * from './POV';
