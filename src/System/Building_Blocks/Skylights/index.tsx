// Skylights Building Block — Canonical Flat Module
import React from 'react';

export interface SkylightMetrics {
  shape: 'Octagonal' | 'Rectangular' | 'Domed';
  transmittance: number;
  uvRejection: number;
  frameMaterial: string;
}

export const SKYLIGHT_METRICS: SkylightMetrics = {
  shape: 'Octagonal',
  transmittance: 0.82,
  uvRejection: 0.99,
  frameMaterial: 'Anodized Brass & Tempered Glass',
};

export const Skylights: React.FC<React.PropsWithChildren<{ id?: string }>> = ({
  id = 'skylights-canonical',
  children,
}) => {
  return <div id={id}>{children}</div>;
};

export default Skylights;
