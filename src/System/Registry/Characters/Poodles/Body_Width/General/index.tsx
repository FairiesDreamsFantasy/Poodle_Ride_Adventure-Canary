
/**
 * Poodle Body Width Registry
 */
export const POODLE_BODY_WIDTH_MAP: Record<string, number> = {
  'Abigay Rose Kone': 50, // inches
  'Anninne-Amelia Rose Julisus': 56, // inches
  'Dymond Daisy Qin-Reynolds': 45, // inches
  'Abigail Marigold Kenyatta': 42, // inches
  'Classic White Poodle': 25.2,
  'White Poodle': 25.2,
  'Classic Brown Female Poodle': 25.2,
  'Brown Female Poodle': 25.2,
  'Classic Blue Poodle': 25.2,
  'Blue Poodle': 25.2,
  'Classic Lavender Poodle': 25.2,
  'Lavender Poodle': 25.2,
  'Olga-Olivia': 32
};

export function getPoodleBodyWidth(name: string): number | null {
  return POODLE_BODY_WIDTH_MAP[name] || null;
}
