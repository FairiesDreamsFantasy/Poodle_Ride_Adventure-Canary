/**
 * Rasta-Manor (1st_Floor): West_Grand_Arcade
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, AREA_DIMENSIONS } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { RED_EMERALD_DOOR_METRICS } from "../../../../../System/Building_Blocks/Doors/Sliding_Doors/Crafted/Red_Emerald-and-Gold_Decorated_Sliding_Door/General";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * West Grand Arcade 2-D Animations
 */
export const WestGrandArcade2D = { name: 'West Grand Arcade 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * West Grand Arcade 3-D Animations
 */
export const WestGrandArcade3D = { name: 'West Grand Arcade 3-D' };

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
 * West Grand Arcade Color Palette
 */
export const WestGrandArcadeColorPalette = { name: 'West Grand Arcade Color Palette' };

// ============================================================================
// Flattened Module: Animations/East/index.tsx
// ============================================================================

/**
 * West Grand Arcade East Rendering
 * Handles the Red Emerald Sliding Door back to Rugged Play Field.
 */
export const drawWestGrandArcadeEast = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = Math.abs(state.gridX - 2000);
  const scale = 400 / (dist + 50);

  const doorW = 200 * scale;
  const doorH = 300 * scale;
  const doorX = width / 2 - doorW / 2;
  const doorY = horizon - doorH;

  const progress = state.ruggedWestArcadeDoorProgress || 0;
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
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * West Grand Arcade Geometry Animations
 */
export const WestGrandArcadeGeometry = { name: 'West Grand Arcade Geometry' };

// ============================================================================
// Flattened Module: Animations/North/index.tsx
// ============================================================================

/**
 * West Grand Arcade North Rendering
 */
export const drawWestGrandArcadeNorth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  ctx.fillStyle = "#2E8B57";
  ctx.fillRect(0, 0, width, horizon);
};

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * West Grand Arcade Pixelation Animations
 */
export const WestGrandArcadePixelations = { name: 'West Grand Arcade Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * West Grand Arcade Polygon Animations
 */
export const WestGrandArcadePolygons = { name: 'West Grand Arcade Polygons' };

// ============================================================================
// Flattened Module: Animations/South/index.tsx
// ============================================================================

/**
 * West Grand Arcade South Rendering
 */
export const drawWestGrandArcadeSouth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  ctx.fillStyle = "#2E8B57";
  ctx.fillRect(0, 0, width, horizon);
};

// ============================================================================
// Flattened Module: Animations/West/index.tsx
// ============================================================================

/**
 * West Grand Arcade West Rendering
 * Handles the view towards the western end of the arcade.
 */
export const drawWestGrandArcadeWest = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  // Arched ceiling and grand perspective
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.1, horizon);
  ctx.quadraticCurveTo(width * 0.5, 0, width * 0.9, horizon);
  ctx.stroke();
};

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const WestGrandArcadeAnimations = {
  name: 'West Grand Arcade Animations',
};

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * West Grand Arcade Dimensions
 */
export const WEST_GRAND_ARCADE_DIMENSIONS = {
  width: 2000,
  height: 2000,
  name: 'West Grand Arcade'
};

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/WestGrandArcadeCollision.ts
// ============================================================================

export const handleWestGrandArcadeCollision = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: string,
  dims: { width: number, height: number }
) => {
  let isBlocked = false;
  let wallDesc = "";

  // Transition boundaries
  if (nextX < 0 || nextX > dims.width || nextY < 0 || nextY > dims.height) {
    const isAtNorthDoor = nextY >= dims.height && nextX >= 1980 && nextX <= 2000;
    const isAtNorthPlayground = nextY >= dims.height && nextX >= 0 && nextX <= 10;
    const isAtSouthDoor = nextY <= 0 && nextX >= 1980 && nextX <= 2000;
    const isAtEastDoor = nextX >= dims.width && nextY >= 990 && nextY <= 1010;

    if (isAtNorthDoor || isAtNorthPlayground || isAtSouthDoor || isAtEastDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= dims.height) wallDesc = "The North wall is solid, except for the archway to the grand indoor playground at the east end and a small opening at the west end.";
      else if (nextY <= 0) wallDesc = "The South wall is solid, except for the archway to the gym at the east end.";
      else if (nextX >= dims.width) wallDesc = "The East wall is solid, with an archway to the rugged play field in the center.";
      else if (nextX <= 0) wallDesc = "The West wall is a solid, elegantly finished surface.";
    }
  }

  // Example: A small ramp or obstacle in the center
  const isOnRamp = nextX >= dims.width / 2 - 50 && nextX <= dims.width / 2 + 50;
  
  return { 
    isBlocked, 
    wallDesc,
    isRampStep: isOnRamp,
    isDescending: false 
  };
};

// ============================================================================
// Flattened Module: WestGrandArcadeRenderer.tsx
// ============================================================================

/**
 * WEST GRAND ARCADE RENDERER
 * A distinctive transition lounge with gold accents and a high-quality aesthetic.
 */
export function drawWestGrandArcade(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const currentDims = AREA_DIMENSIONS.WestGrandArcade;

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

  // Ceiling (Art Deco Polygons)
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, width, horizon * 0.2);

  // Structural Pillars (12 inches thick as per the pattern)
  const pillarWidth = (1 / currentDims.width) * width; // 1 foot thick
  const pillarSpacing = (100 / currentDims.width) * width; // 100ft spacing
  ctx.fillStyle = '#d4af37'; // Gold Pillars
  for (let x = 0; x < width; x += pillarSpacing) {
    ctx.fillRect(x, 0, pillarWidth, height);
    
    // Cross-bracing "X" logic for structural strength (Artistic visual)
    if (state.pixelRatio >= 0.5) {
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + pillarSpacing, horizon);
      ctx.moveTo(x + pillarSpacing, 0);
      ctx.lineTo(x, horizon);
      ctx.stroke();
    }
  }

  // Directional Animation Delegation
  if (state.direction === 'North') {
    drawWestGrandArcadeNorth(ctx, width, height, state, horizon);
  } else if (state.direction === 'South') {
    drawWestGrandArcadeSouth(ctx, width, height, state, horizon);
  } else if (state.direction === 'East') {
    drawWestGrandArcadeEast(ctx, width, height, state, horizon);
  } else if (state.direction === 'West') {
    drawWestGrandArcadeWest(ctx, width, height, state, horizon);
  }

  ctx.restore();
}
