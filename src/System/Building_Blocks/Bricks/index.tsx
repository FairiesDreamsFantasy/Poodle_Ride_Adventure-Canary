// Bricks Building Block — Canonical Flat Module
import React from 'react';

export interface BrickMetrics {
  standardLengthInches: number;
  standardHeightInches: number;
  standardDepthInches: number;
  mortarAllowanceInches: number;
  compressiveStrengthPsi: number;
}

export const BRICK_METRICS: BrickMetrics = {
  standardLengthInches: 8,
  standardHeightInches: 2.25,
  standardDepthInches: 3.625,
  mortarAllowanceInches: 0.375,
  compressiveStrengthPsi: 3000,
};

export const Bricks: React.FC<React.PropsWithChildren<{ id?: string }>> = ({
  id = 'bricks-canonical',
  children,
}) => {
  return <div id={id}>{children}</div>;
};

export default Bricks;
