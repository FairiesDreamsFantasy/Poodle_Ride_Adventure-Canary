/**
 * Canonical Flattened Adventure House Animations Module
 * Consolidates 2-D, 3-D, Geometry, Polygons, Color Palette, Pattern Palette, and Texture Palette.
 */

export const TwoDAnimations = { name: '2-D Animations' };

export const ThreeDAnimations = { name: '3-D Animations' };

export const PolygonsAnimations = { name: 'Polygons Animations' };

export const GeometryAnimations = { name: 'Geometry Animations' };

export const PatternPalette = {
  name: 'Pattern Palette',
  patterns: ['Solid', 'Stripes', 'Spots', 'Polka_Dots'] as const,
};

export const TexturePalette = {
  name: 'Texture Palette',
  textures: ['Smooth', 'Curly', 'Fluffy', 'Wavy'] as const,
};

export const ColorPaletteAnimations = { name: 'Color Palette Animations' };

export const AdventureHouseAnimations = {
  TwoDAnimations,
  ThreeDAnimations,
  PolygonsAnimations,
  GeometryAnimations,
  ColorPaletteAnimations,
  PatternPalette,
  TexturePalette,
};

export default AdventureHouseAnimations;
