// Mortar Building Block — Canonical Flat Module

export const MORTAR_METRICS = {
  thickness: 0.05, // feet (~0.6 inches)
  composition: 'High-Tensile Cement Mixture',
  color: '#888888',
};

export const Mortar = {
  getMetrics: () => MORTAR_METRICS,
};

export default Mortar;
