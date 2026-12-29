import React from 'react';

export interface SlidingDoorConfig {
  id: string;
  totalWidth: number; // e.g., 20 feet
  height: number;     // e.g., 20 feet
  panelCount: number; // 2
  panelWidth: number; // 10 feet
  material: 'Rainbow_Glass' | 'Blue_Steel' | 'Steel_Glass' | 'Solid_Wood';
  frameColor: string;
  isOpen: boolean;
  openProgress: number; // 0 (closed) to 1 (fully open)
  position: { x: number; y: number; z?: number };
}

export const defaultSlidingDoorConfig: SlidingDoorConfig = {
  id: 'standard_sliding_door',
  totalWidth: 20,
  height: 20,
  panelCount: 2,
  panelWidth: 10,
  material: 'Steel_Glass',
  frameColor: '#ff00ff',
  isOpen: false,
  openProgress: 0,
  position: { x: 1000, y: 0 },
};

export const SlidingDoorsModule = {
  config: defaultSlidingDoorConfig,
  type: 'Sliding_Doors',
};

export default SlidingDoorsModule;
