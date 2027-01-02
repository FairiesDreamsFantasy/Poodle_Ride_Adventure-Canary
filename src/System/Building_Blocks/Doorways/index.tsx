// Doorways Building Block — Canonical Flat Module

export const DOORWAY_METRICS = {
  standardWidth: 80,
  standardHeight: 210,
  material: 'Structural Frame',
};

export const DOORWAY_CRAFTED_METRICS = {
  standardWidth: 20, // feet
  standardHeight: 20, // feet
  clearance: 0.1, // feet buffer
};

export const Doorways = {
  getStandardMetrics: () => DOORWAY_METRICS,
  getCraftedMetrics: () => DOORWAY_CRAFTED_METRICS,
  getDescription: (type: string = 'Standard') => {
    return `A ${type} doorway measuring ${DOORWAY_METRICS.standardWidth}cm by ${DOORWAY_METRICS.standardHeight}cm.`;
  },
};

export default Doorways;
