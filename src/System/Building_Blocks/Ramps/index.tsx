// Ramps Building Block — Canonical Flat Module
import React from 'react';

export interface RampMetrics {
  /** Preserved Sky Ramp Foyer teleportation zone width in feet (see AGENTS.md). */
  skyRampWidthFeet: number;
  maxRecommendedSlopeRatio: number;
  standardRailingHeightFeet: number;
}

export const RAMP_METRICS: RampMetrics = {
  skyRampWidthFeet: 19.5,
  maxRecommendedSlopeRatio: 1 / 12,
  standardRailingHeightFeet: 3.5,
};

export const Ramps: React.FC<React.PropsWithChildren<{ id?: string }>> = ({
  id = 'ramps-canonical',
  children,
}) => {
  return <div id={id}>{children}</div>;
};

export default Ramps;
