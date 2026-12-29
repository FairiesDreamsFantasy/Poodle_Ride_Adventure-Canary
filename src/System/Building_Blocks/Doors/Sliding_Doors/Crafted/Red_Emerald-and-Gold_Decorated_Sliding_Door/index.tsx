import { RED_EMERALD_DOOR_METRICS } from './General';

/**
 * Red Emerald-and-Gold Decorated Sliding Door Building Block
 * Features pocket door animation logic.
 */
export const RedEmeraldSlidingDoor = {
  getMetrics: () => RED_EMERALD_DOOR_METRICS,
  
  // Pocket door calculation: Panel shifts by its full width into the wall
  getPanelOffset: (progress: number) => {
    return RED_EMERALD_DOOR_METRICS.panelWidth * progress;
  }
};
