/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from './Crafted';
export * from './Classic';

import { getCraftedPoodleNarration } from './Crafted';
import { getClassicPoodleNarration } from './Classic';
import { WHITE_FOX_NARRATION_PROFILE } from '../Fox';

export function getPoodleNarration(name: string) {
  if (name === 'White Fox') {
    return WHITE_FOX_NARRATION_PROFILE;
  }
  if (
    name.includes('Classic') ||
    name === 'White Poodle' ||
    name === 'Brown Female Poodle' ||
    name === 'Blue Poodle' ||
    name === 'Lavender Poodle'
  ) {
    return getClassicPoodleNarration(name);
  }
  return getCraftedPoodleNarration(name);
}
