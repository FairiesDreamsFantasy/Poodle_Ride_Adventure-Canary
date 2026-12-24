/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
export * from './WhiteFox';

import { WHITE_FOX_NARRATION_PROFILE } from './WhiteFox';

export function getFoxNarration(name: string) {
  if (name === 'White Fox' || name.toLowerCase().includes('fox')) {
    return WHITE_FOX_NARRATION_PROFILE;
  }
  return WHITE_FOX_NARRATION_PROFILE;
}
