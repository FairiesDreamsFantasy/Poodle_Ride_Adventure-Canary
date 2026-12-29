/**
 * Rasta-Manor (1st_Floor): East_Grand_Arcade
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { RED_EMERALD_DOOR_METRICS } from "../../../../../System/Building_Blocks/Doors/Sliding_Doors/Crafted/Red_Emerald-and-Gold_Decorated_Sliding_Door/General";
import { AREA_DIMENSIONS } from "../../../../../System/Engine/Core/Constants";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * East Grand Arcade 2-D Animations
 */
export const EastGrandArcade2D = { name: 'East Grand Arcade 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * East Grand Arcade 3-D Animations
 */
export const EastGrandArcade3D = { name: 'East Grand Arcade 3-D' };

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
 * East Grand Arcade Color Palette
 */
export const EastGrandArcadeColorPalette = { name: 'East Grand Arcade Color Palette' };

// ============================================================================
// Flattened Module: Animations/East/index.tsx
// ============================================================================

/**
 * East Grand Arcade East Rendering
 * Handles the view towards the eastern end.
 */
export const drawEastGrandArcadeEast = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  // Grand Arched Perspective
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.1, horizon);
  ctx.quadraticCurveTo(width * 0.5, 0, width * 0.9, horizon);
  ctx.stroke();
};

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * East Grand Arcade Geometry Animations
 */
export const EastGrandArcadeGeometry = { name: 'East Grand Arcade Geometry' };

// ============================================================================
// Flattened Module: Animations/North/index.tsx
// ============================================================================

/**
 * East Grand Arcade North Rendering
 */
export const drawEastGrandArcadeNorth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  ctx.fillStyle = "#2E8B57";
  ctx.fillRect(0, 0, width, horizon);
};

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * East Grand Arcade Pixelation Animations
 */
export const EastGrandArcadePixelations = { name: 'East Grand Arcade Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * East Grand Arcade Polygon Animations
 */
export const EastGrandArcadePolygons = { name: 'East Grand Arcade Polygons' };

// ============================================================================
// Flattened Module: Animations/South/index.tsx
// ============================================================================

/**
 * East Grand Arcade South Rendering
 */
export const drawEastGrandArcadeSouth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  ctx.fillStyle = "#2E8B57";
  ctx.fillRect(0, 0, width, horizon);
};

// ============================================================================
// Flattened Module: Animations/West/index.tsx
// ============================================================================

/**
 * East Grand Arcade West Rendering
 * Handles the Red Emerald Sliding Door back to Rugged Play Field.
 */
export const drawEastGrandArcadeWest = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = state.gridX;
  const scale = 400 / (dist + 50);

  const doorW = 200 * scale;
  const doorH = 300 * scale;
  const doorX = width / 2 - doorW / 2;
  const doorY = horizon - doorH;

  const progress = state.ruggedEastArcadeDoorProgress || 0;
  const paneW = doorW / 2;

  // Render Pocket Door Voids
  ctx.fillStyle = "#000";
  ctx.fillRect(doorX - paneW, doorY, paneW, doorH);
  ctx.fillRect(doorX + doorW, doorY, paneW, doorH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(doorX - paneW, doorY, doorW + doorW, doorH);
  ctx.clip();

  // Left Pane
  const leftPaneX = doorX - paneW * progress;
  drawRedEmeraldPane(ctx, leftPaneX, doorY, paneW, doorH, scale);

  // Right Pane
  const rightPaneX = doorX + paneW + paneW * progress;
  drawRedEmeraldPane(ctx, rightPaneX, doorY, paneW, doorH, scale);

  ctx.restore();

  // Black Frame
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 10 * scale;
  ctx.strokeRect(doorX, doorY, doorW, doorH);
};

function drawRedEmeraldPane(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, scale: number) {
  const { colors, windowDiameter, windowFrameWidth, emeraldCount, diamondCount } = RED_EMERALD_DOOR_METRICS;
  ctx.fillStyle = colors.door;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2 * scale;
  ctx.strokeRect(x, y, w, h);

  const winR = (windowDiameter / 2) * 10 * scale;
  const winX = x + w / 2;
  const winY = y + h * 0.3;

  ctx.beginPath();
  ctx.arc(winX, winY, winR, 0, Math.PI * 2);
  ctx.strokeStyle = colors.frame;
  ctx.lineWidth = windowFrameWidth * 12 * scale;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.arc(winX, winY, winR - (windowFrameWidth * 6 * scale), 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "rgba(100, 200, 255, 0.3)";
  ctx.fillRect(winX - winR, winY - winR, winR * 2, winR * 2);
  ctx.restore();

  const decorR = winR + (windowFrameWidth * 10 * scale);
  for (let i = 0; i < emeraldCount; i++) {
    const angle = (i / emeraldCount) * Math.PI * 2;
    const ex = winX + Math.cos(angle) * decorR;
    const ey = winY + Math.sin(angle) * decorR;
    ctx.beginPath();
    ctx.arc(ex, ey, 5 * scale, 0, Math.PI * 2);
    ctx.fillStyle = colors.emerald;
    ctx.fill();

    const dAngle = angle + (Math.PI / emeraldCount);
    const dx = winX + Math.cos(dAngle) * decorR;
    const dy = winY + Math.sin(dAngle) * decorR;
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = colors.diamond;
    ctx.fillRect(-4 * scale, -4 * scale, 8 * scale, 8 * scale);
    ctx.restore();
  }
}

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const EastGrandArcadeAnimations = {
  name: 'East Grand Arcade Animations',
};

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * East Grand Arcade Dimensions
 */
export const EAST_GRAND_ARCADE_DIMENSIONS = {
  width: 2000,
  height: 2000,
  name: 'East Grand Arcade'
};

// ============================================================================
// Flattened Module: EastGrandArcadeRenderer.tsx
// ============================================================================

/**
 * Renders the East Grand Arcade.
 * A grand indoor walkway featuring marble floors and high arched ceilings.
 */
export function drawEastGrandArcade(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;

  ctx.save();

  // Floor (Polished White Marble with Gold trim)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, horizon, width, height - horizon);

  // Gold Tile Lines
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1;
  const tileSize = 100;
  for (let x = 0; x < width; x += tileSize) {
    ctx.beginPath(); ctx.moveTo(x, horizon); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = horizon; y < height; y += tileSize) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }

  // Walls (Sea Green Art Deco style)
  ctx.fillStyle = "#2E8B57"; // Sea Green
  ctx.fillRect(0, 0, width, horizon);

  // Directional Animation Delegation
  if (state.direction === 'North') {
    drawEastGrandArcadeNorth(ctx, width, height, state, horizon);
  } else if (state.direction === 'South') {
    drawEastGrandArcadeSouth(ctx, width, height, state, horizon);
  } else if (state.direction === 'East') {
    drawEastGrandArcadeEast(ctx, width, height, state, horizon);
  } else if (state.direction === 'West') {
    drawEastGrandArcadeWest(ctx, width, height, state, horizon);
  }

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/EastGrandArcadeCollision.ts
// ============================================================================

export interface CollisionResult {
  isBlocked: boolean;
  wallDesc: string;
}

/**
 * Handles collision logic specifically for the East Grand Arcade.
 */
export const handleEastGrandArcadeCollision = (
  nextX: number,
  nextY: number
): CollisionResult => {
  const currentDims = AREA_DIMENSIONS['EastGrandArcade'] || { width: 2000, height: 2000 };
  let isBlocked = false;
  let wallDesc = "";

  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    const isAtNorthDoor = nextY >= currentDims.height && nextX >= 1980 && nextX <= 2000; // to Grand Ballroom
    
    if (isAtNorthDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= currentDims.height) wallDesc = "The North wall is solid, except for the entrance to the Grand Ballroom.";
      else if (nextY <= 0) wallDesc = "The South wall of the East Grand Arcade is a grand, finished surface.";
      else if (nextX >= currentDims.width) wallDesc = "The East wall is solid stone.";
      else if (nextX <= 0) wallDesc = "The West wall is solid stone.";
    }
  }

  return { isBlocked, wallDesc };
};
