// Door Frames Building Block — Canonical Flat Module

export const DOOR_FRAME_METRICS = {
  depth: 15,
  thickness: 5,
  materials: ['Oak', 'Steel', 'Mahogany'],
};

export const DOOR_FRAME_CRAFTED_METRICS = {
  standardThickness: 0.5, // feet
  standardDepth: 1, // feet
  materials: ['Mahogany', 'Polished Steel', 'Green and Gold Striped Oak'],
};

export const DoorFrames = {
  getMetrics: () => DOOR_FRAME_METRICS,
  getCraftedMetrics: () => DOOR_FRAME_CRAFTED_METRICS,
  getMaterialDescription: (index: number = 0) => {
    return DOOR_FRAME_METRICS.materials[index] || DOOR_FRAME_METRICS.materials[0];
  },
};

export default DoorFrames;
