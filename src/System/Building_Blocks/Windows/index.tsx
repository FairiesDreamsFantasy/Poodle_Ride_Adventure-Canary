// Windows Building Block — Canonical Flat Module
import React from 'react';

export const WINDOW_CRAFTED_METRICS = {
  standardWidth: 4, // feet
  standardHeight: 6, // feet
  sillHeight: 3, // feet from floor
  glassType: 'Reinforced Thermal Glass',
};

export const WindowCatalog = {
  getMetrics: () => WINDOW_CRAFTED_METRICS,
};

export const Windows: React.FC<React.PropsWithChildren<{ id?: string }>> = ({
  id = 'windows-canonical',
  children,
}) => {
  return <div id={id}>{children}</div>;
};

export default Windows;
