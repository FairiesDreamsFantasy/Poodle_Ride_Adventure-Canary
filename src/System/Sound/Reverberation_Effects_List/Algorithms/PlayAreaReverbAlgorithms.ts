/**
 * Play Area Reverb Algorithms
 * Determines acoustic echo suppression for exterior or specific play areas.
 */
export const getPlayAreaEchoState = (area: string): boolean | null => {
  if (['Garden', 'FrontPorch', 'BackPorch', 'Sidewalk', 'Street'].includes(area)) {
    return false;
  }
  return null;
};
