
/**
 * Poodle Fur Color System
 * Scientific categorization of coat colors.
 */
export enum PoodleFurColor {
  WHITE = 'WHITE',
  YELLOW = 'YELLOW',
  CREAM = 'CREAM',
  BLUE = 'BLUE',
  GREEN = 'GREEN',
  RED = 'RED',
  GRAY = 'GRAY',
  BLACK = 'BLACK',
  ORANGE = 'ORANGE',
  INDIGO = 'INDIGO',
  VIOLET = 'VIOLET',
  PINK = 'PINK',
  BROWN = 'BROWN',
  GOLD = 'GOLD',
  SILVER = 'SILVER',
  BRONZE = 'BRONZE',
  AMBER = 'AMBER',
  LIGHT_YELLOW = 'LIGHT_YELLOW',
  RED_ORANGE = 'RED_ORANGE',
  LAVENDER = 'LAVENDER'
}

export const POODLE_FUR_COLOR_MAP: Record<string, PoodleFurColor> = {
  'Abigay Rose Kone': PoodleFurColor.WHITE,
  'Anninne-Amelia Rose Julisus': PoodleFurColor.RED_ORANGE,
  'Abigail Marigold Kenyatta': PoodleFurColor.CREAM,
  'Dymond Daisy Qin-Reynolds': PoodleFurColor.LIGHT_YELLOW,
  'Classic White Poodle': PoodleFurColor.WHITE,
  'White Poodle': PoodleFurColor.WHITE,
  'Classic Brown Female Poodle': PoodleFurColor.BROWN,
  'Brown Female Poodle': PoodleFurColor.BROWN,
  'Classic Blue Poodle': PoodleFurColor.BLUE,
  'Blue Poodle': PoodleFurColor.BLUE,
  'Classic Lavender Poodle': PoodleFurColor.LAVENDER,
  'Lavender Poodle': PoodleFurColor.LAVENDER,
  'Olga-Olivia': PoodleFurColor.GRAY,
  'Chloe Joseph Gray-Michaels': PoodleFurColor.GRAY
};
