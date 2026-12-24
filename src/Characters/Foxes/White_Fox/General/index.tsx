/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
/** WHITE FOX GENERAL DATA */
export const WHITE_FOX_CONSTANTS = {
  NAME: 'White Fox',
  BODY_COLOR: '#fdf5e6',
} as const;

export const WHITE_FOX_DESCRIPTION =
  'A white fox with a pinkish white tail and a girl-like head perched on her neck. She has a shiny pink warm nose without nostrils, blue eyes with circular pupils, and pinkish red hair in 24-inch side puffs. She features peach skin with a slight shine and pink pads beneath her paws. Most uniquely, she has large butterfly wings starting at her spine, allowing a rider to sit between them. She specially eats flowers.';

export const WHITE_FOX_CORE = {
  id: 'fox',
  name: WHITE_FOX_CONSTANTS.NAME,
  type: 'Fox' as const,
  isPoodle: false,
  bodyColor: WHITE_FOX_CONSTANTS.BODY_COLOR,
  headColor: '#ffdab9',
  hairColor: '#ff4d4d',
  noseColorInner: '#ffc0cb',
  noseColorOuter: '#ff69b4',
  wingColors: ['#ff00ff', '#4b0082', '#0000ff'] as const,
  description: WHITE_FOX_DESCRIPTION,
  availableInAreas: ['Garden', 'BackPorch'] as const,
  wearsCollar: false,
  diet: 'Flowers',
};
