// Exterior Building Block — Canonical Flat Module

export const EXTERIOR_METRICS = {
  wallThickness: 2, // feet
  facingMaterial: 'Cut Stone',
  insulationType: 'Scientific Thermal Layer',
};

export const EXTERIOR_CRAFTED_METRICS = {
  finish: 'White Stucco with Gold Accents',
  trimColor: '#D4AF37',
  accentFrequency: 20, // feet
};

export const Exterior = {
  getMetrics: () => EXTERIOR_METRICS,
  getCraftedMetrics: () => EXTERIOR_CRAFTED_METRICS,
};

export default Exterior;
