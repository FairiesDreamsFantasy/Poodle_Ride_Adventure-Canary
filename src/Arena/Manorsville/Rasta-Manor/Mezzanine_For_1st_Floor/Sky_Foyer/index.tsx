/**
 * Rasta-Manor (Mezzanine_For_1st_Floor): Sky_Foyer
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";

// ============================================================================
// Flattened Module: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================

/**
 * Pattern Palette Registry
 * Standardized pattern and shading logic for game graphics.
 */
export const PatternPalette = {
  name: "Pattern Palette",
  patterns: ["Solid", "Stripes", "Spots", "Polka_Dots"]
};

// ============================================================================
// Flattened Module: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================

/**
 * Texture Palette Registry
 * Standardized shader textures for game surfaces.
 */
export const TexturePalette = {
  name: "Texture Palette",
  textures: ["Smooth", "Curly", "Fluffy", "Wavy"]
};

// ============================================================================
// Flattened Module: Animations/Color_Palette/index.tsx
// ============================================================================

/**
 * Sky Foyer Color Palette
 */
export const SKY_FOYER_COLORS = {
  walkway: '#FFD1DC', // Pinkish mezzanine walkway
  railing: '#B39DDB', // Purple/Lavender railing
  ramp: '#E1BEE7', // Light Purple for Sky Ramp
  stars: '#FFFFFF', // Starry accents
};

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * Sky Foyer Dimensions (Mezzanine for 1st Floor Foyer)
 */
export const SKY_FOYER_DIMENSIONS = {
  width: 4000, // Matching Foyer width
  height: 4000, // Matching Foyer height
  walkwayWidth: 40, // Perimeter walkway (Standardized)
  rampWidth: 19.5, // Tarcist teleportation zone (Standardized "Masterpiece")
};

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Sky Foyer 2-D Rendering Logic (Standardized Mezzanine)
 */
export function drawSkyFoyer2D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  viewScale: number,
  time: number
) {
  const walkwayWidth = SKY_FOYER_DIMENSIONS.walkwayWidth * viewScale;
  const rampWidth = SKY_FOYER_DIMENSIONS.rampWidth * viewScale;

  // 1. Perimeter Walkway
  ctx.fillStyle = SKY_FOYER_COLORS.walkway;
  ctx.fillRect(0, 0, width, walkwayWidth); // North
  ctx.fillRect(0, height - walkwayWidth, width, walkwayWidth); // South
  ctx.fillRect(0, 0, walkwayWidth, height); // West
  ctx.fillRect(width - walkwayWidth, 0, walkwayWidth, height); // East

  // 2. Sky Ramp (The Tarcist Zone - 19.5ft)
  ctx.fillStyle = SKY_FOYER_COLORS.ramp;
  const rampX = (width - rampWidth) / 2;
  ctx.fillRect(rampX, walkwayWidth, rampWidth, height - walkwayWidth * 2);

  // 3. Railing Detail (Artistic Craftsmanship)
  ctx.strokeStyle = SKY_FOYER_COLORS.railing;
  ctx.lineWidth = 4 * viewScale;
  ctx.strokeRect(walkwayWidth, walkwayWidth, width - walkwayWidth * 2, height - walkwayWidth * 2);
}

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Sky Foyer 3-D Rendering Placeholder
 */
export const SkyFoyer3D = {
  render: (gl: any) => {
    // 3D Placeholder
  }
};

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Sky Foyer Geometry Data
 */
export const SKY_FOYER_GEOMETRY = {
  meshes: []
};

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Sky Foyer Pixelation Settings
 */
export const SKY_FOYER_PIXELATION = {
  active: false,
  scale: 1
};

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Sky Foyer Polygon Data
 */
export const SKY_FOYER_POLYGONS = {
  outlines: []
};

// ============================================================================
// Flattened Module: Description/index.tsx
// ============================================================================

/**
 * Sky Foyer Description
 */
export const SKY_FOYER_DESCRIPTION = {
  id: 'sky_foyer_mezzanine',
  name: 'Sky Foyer Mezzanine',
  type: 'Mezzanine',
  dimensions: SKY_FOYER_DIMENSIONS,
  description: 'An elevated observation level above the main Foyer, featuring a specialized sky ramp.',
};

// ============================================================================
// Flattened Module: Glass Barriers/index.tsx
// ============================================================================

export interface BarrierSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  description: string;
}

/**
 * Glass Barrier at the Upper Foyer
 * Raised by 4 feet (Total height improvement)
 * Each side is 14560 feet (728 units * 20 feet/unit)
 * Perimeter is 58240 feet (2912 units * 20 feet/unit)
 * Centered from x36 y36 to x764 y764
 */
export const GLASS_BARRIER: BarrierSegment[] = [
  { x1: 36, y1: 36, x2: 764, y2: 36, description: "North Glass Barrier" },
  { x1: 764, y1: 36, x2: 764, y2: 764, description: "East Glass Barrier" },
  { x1: 36, y1: 764, x2: 764, y2: 764, description: "South Glass Barrier" },
  { x1: 36, y1: 36, x2: 36, y2: 764, description: "West Glass Barrier" },
  { x1: 20, y1: 1340, x2: 20, y2: 1980, description: "West perimeter glass barrier" }
];

export const isCollidingWithGlassBarrier = (x: number, y: number, nextX: number, nextY: number): string | null => {
  // Check if crossing the inner perimeter (36-764)
  // If we were outside (x < 36 or x > 764 or y < 36 or y > 764) and try to move inside
  // Or if we are at the boundary
  
  if (nextX > 36 && nextX < 764 && nextY > 36 && nextY < 764) {
    if (x <= 36) return "The glass barrier prevents you from moving East into the foyer opening.";
    if (x >= 764) return "The glass barrier prevents you from moving West into the foyer opening.";
    if (y <= 36) return "The glass barrier prevents you from moving South into the foyer opening.";
    if (y >= 764) return "The glass barrier prevents you from moving North into the foyer opening.";
  }
  
  return null;
};

// ============================================================================
// Flattened Module: SkyFoyerRenderer.ts
// ============================================================================

export function drawSkyFoyerMezzanine(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number, horizon: number, isNight: boolean, isEvening: boolean) {
  // Upper Foyer Perimeter Walkway (Sky Level)
  // This level maintains the 45-foot ceiling height, providing a consistent sense of space.
  ctx.save();
  ctx.fillStyle = isNight ? "rgba(68, 17, 51, 0.8)" : (isEvening ? "rgba(136, 34, 85, 0.8)" : "rgba(255, 204, 224, 0.8)");
  const walkwayWidth = width * 0.15;
  ctx.fillRect(0, 0, width, walkwayWidth);
  ctx.fillRect(0, height - walkwayWidth, width, walkwayWidth);
  ctx.fillRect(0, 0, walkwayWidth, height);
  ctx.fillRect(width - walkwayWidth, 0, walkwayWidth, height);
  
  // Glass Barrier (7 feet high = 70 units)
  const barrierHeight = 70;
  ctx.strokeStyle = "#d4af37"; // Brass rail
  ctx.lineWidth = 4;
  const x1 = walkwayWidth;
  const y1 = walkwayWidth;
  const x2 = width - walkwayWidth;
  const y2 = height - walkwayWidth;
  
  // Glass base
  ctx.fillStyle = "rgba(173, 216, 230, 0.05)";
  
  // Draw North barrier
  ctx.fillRect(x1, y1 - barrierHeight, x2 - x1, barrierHeight);
  ctx.strokeRect(x1, y1 - barrierHeight, x2 - x1, barrierHeight);
  // Reflection
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(x1, y1 - barrierHeight);
  ctx.lineTo(x1 + 50, y1 - barrierHeight);
  ctx.lineTo(x1 + 20, y1);
  ctx.lineTo(x1, y1);
  ctx.fill();

  // Draw South barrier
  ctx.fillStyle = "rgba(173, 216, 230, 0.05)";
  ctx.fillRect(x1, y2, x2 - x1, barrierHeight);
  ctx.strokeRect(x1, y2, x2 - x1, barrierHeight);
  // Reflection
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 50, y2);
  ctx.lineTo(x2 - 20, y2 + barrierHeight);
  ctx.lineTo(x2, y2 + barrierHeight);
  ctx.fill();

  // Draw West barrier
  ctx.fillStyle = "rgba(173, 216, 230, 0.05)";
  const arcYMin = (1320 / 2000) * height;
  const arcYMax = (1340 / 2000) * height;
  
  // Upper West Wall sections
  ctx.fillRect(x1 - barrierHeight, y1, barrierHeight, arcYMin - y1);
  ctx.strokeRect(x1 - barrierHeight, y1, barrierHeight, arcYMin - y1);
  ctx.fillRect(x1 - barrierHeight, arcYMax, barrierHeight, y2 - arcYMax);
  ctx.strokeRect(x1 - barrierHeight, arcYMax, barrierHeight, y2 - arcYMax);
  
  // Archway Opening at y1320-1340
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.fillRect(x1 - barrierHeight, arcYMin, barrierHeight, arcYMax - arcYMin);
  
  // Reflection on West Glass
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(x1 - barrierHeight, y1);
  ctx.lineTo(x1 - barrierHeight, y1 + 50);
  ctx.lineTo(x1, y1 + 20);
  ctx.lineTo(x1, y1);
  ctx.fill();

  // Draw East barrier
  ctx.fillStyle = "rgba(173, 216, 230, 0.05)";
  ctx.fillRect(x2, y1, barrierHeight, y2 - y1);
  ctx.strokeRect(x2, y1, barrierHeight, y2 - y1);
  // Reflection
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(x2 + barrierHeight, y2);
  ctx.lineTo(x2 + barrierHeight, y2 - 50);
  ctx.lineTo(x2, y2 - 20);
  ctx.lineTo(x2, y2);
  ctx.fill();
  
  ctx.restore();
}

// ============================================================================
// Flattened Module: index.tsx
// ============================================================================

export const SkyFoyer = {
  ...SKY_FOYER_DESCRIPTION
};
