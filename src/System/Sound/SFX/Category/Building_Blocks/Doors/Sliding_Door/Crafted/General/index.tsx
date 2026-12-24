/**
 * src/System/Sound/SFX/Category/Building_Blocks/Doors/Sliding_Door/Crafted/General/index.tsx
 *
 * Standardized scientific sliding door volume and friction gain curve constants.
 */
export const SCIENTIFIC_SLIDING_DOOR_VOLUME = 0.73671875;

export const BLUE_DOOR_METRICS = {
  duration: 0.7,
  baseFrequency: 120,
  materialResonance: 1.2,
};

export const RAINBOW_GLASS_DOOR_METRICS = {
  duration: 0.6,
  baseFrequency: 140,
  materialResonance: 1.4,
};

export const RED_EMERALD_DOOR_SFX_METRICS = {
  duration: 1.8,
  baseFrequency: 180,
  volume: SCIENTIFIC_SLIDING_DOOR_VOLUME * 1.1,
};

export const SIMULATED_GARDEN_DOOR_METRICS = {
  duration: 0.6,
  baseFrequency: 130,
  materialResonance: 1.3,
};

export const createSlidingDoorGainCurve = (
  ctx: AudioContext,
  duration: number,
  volume: number
) => {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration + 0.02);
  return gain;
};
