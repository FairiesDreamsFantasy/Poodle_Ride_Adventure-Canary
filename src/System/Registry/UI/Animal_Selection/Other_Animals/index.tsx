/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import { RegisteredPoodle } from '../Poodle/General';
import { WHITE_FOX_CONSTANTS, WHITE_FOX_DESCRIPTION } from '@/src/Characters/Foxes/White_Fox/General';

export const OTHER_ANIMAL_SELECTION_ENTRIES: RegisteredPoodle[] = [
  {
    id: 'fox',
    name: WHITE_FOX_CONSTANTS.NAME,
    description: WHITE_FOX_DESCRIPTION,
    category: 'Other Animals',
    color: WHITE_FOX_CONSTANTS.BODY_COLOR,
    supportsBarkToggle: false,
    barkTypes: ['Fox Yip'],
  },
];
