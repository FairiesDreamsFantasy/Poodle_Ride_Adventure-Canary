/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { PoodleOption } from '../Poodle/Crafted';
import { WHITE_FOX_CONSTANTS } from '@/src/Characters/Foxes/White_Fox/General';

export const OTHER_ANIMAL_OPTIONS: PoodleOption[] = [
  {
    id: 'fox',
    name: WHITE_FOX_CONSTANTS.NAME,
    category: 'Other Animals',
    shoulderHeight: '4 feet',
    length: '6.5 feet',
    width: '38 inches (plus large butterfly wings)',
    coatColor: 'White fox fur (#fdf5e6) with pinkish white tail and large butterfly wings',
    tiara: 'None (24-inch pinkish-red side puffs)',
    collar: 'None (does not wear a collar)',
    nose: 'Shiny pink warm nose without nostrils',
    barkType: 'Fox_Yip',
    movementMode: 'Gallop',
    previewColor: WHITE_FOX_CONSTANTS.BODY_COLOR,
    previewTiaraColor: '#ff4d4d',
  },
];
