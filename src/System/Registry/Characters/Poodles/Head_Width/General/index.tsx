
/**
 * Poodle Head Width Registry
 * Strictly excludes ears.
 */
export const POODLE_HEAD_WIDTH_MAP: Record<string, number> = {
  'Abigay Rose Kone': 24, // inches
  'Anninne-Amelia Rose Julisus': 22, // inches
  'Dymond Daisy Qin-Reynolds': 45, // inches
  'Abigail Marigold Kenyatta': 20, // inches
  'Classic White Poodle': 14,
  'White Poodle': 14,
  'Classic Brown Female Poodle': 14,
  'Brown Female Poodle': 14,
  'Classic Blue Poodle': 14,
  'Blue Poodle': 14,
  'Classic Lavender Poodle': 14,
  'Lavender Poodle': 14
};

export function getPoodleHeadWidth(name: string): number | null {
  return POODLE_HEAD_WIDTH_MAP[name] || null;
}
