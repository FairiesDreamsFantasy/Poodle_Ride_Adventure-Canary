// Window Frames Building Block — Canonical Flat Module

export const WINDOW_FRAME_METRICS = {
  depth: 10,
  sillHeight: 90,
  materials: ['Aluminium', 'Vinyl', 'Wood'],
};

export const WindowFrames = {
  getMetrics: () => WINDOW_FRAME_METRICS,
  getSillDescription: () => {
    return `A window sill positioned at ${WINDOW_FRAME_METRICS.sillHeight}cm from the floor level.`;
  },
};

export default WindowFrames;
