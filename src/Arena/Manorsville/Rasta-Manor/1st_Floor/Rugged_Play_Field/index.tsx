/**
 * Rasta-Manor (1st_Floor): Rugged_Play_Field
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, AREA_DIMENSIONS, GRID_SIZE } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { RED_EMERALD_DOOR_METRICS } from "../../../../../System/Building_Blocks/Doors/Sliding_Doors/Crafted/Red_Emerald-and-Gold_Decorated_Sliding_Door/General";
import { Direction } from "../../../../../types";
import { RUGGED_PLAY_FIELD_DESCRIPTIONS } from "../../../../../Description_List/R/RuggedPlayField";
import { TILES } from "../../../../../System/Building_Blocks/BlocksConstants";
import { drawFloorTiling } from "../../../../../System/Engine/Science/Graphical_Renderer/General";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Rugged Play Field 2-D Animations
 * Sprite and canvas-based rendering logic.
 */
export const RuggedPlayField2D = {
  name: "Rugged Play Field 2-D",
  type: "Canvas/2D",
};

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Rugged Play Field 3-D Animations
 * Perspective and 3D depth rendering logic.
 */
export const RuggedPlayField3D = {
  name: "Rugged Play Field 3-D",
  type: "Perspective/3D",
};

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
 * Rugged Play Field Color Palette
 * Established colors for the rugged play field environment.
 */
export const RUGGED_PLAY_FIELD_COLORS = {
  floor: "#228B22", // Forest Green (Centralized Tile lookup)
  rugEdge: "#ff0000", // Red
  rugCenter: "#008000", // Green
  walls: "#2E8B57", // Sea Green
  ceiling: "#1a1a1a", // Dark ceiling
  wood: "#8B4513", // Saddle Brown
};

// ============================================================================
// Flattened Module: Animations/East/index.tsx
// ============================================================================

/**
 * Rugged Play Field East Rendering
 * Handles the East Grand Arcade Red Emerald Sliding Door.
 */
export const drawRuggedPlayFieldEast = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = Math.abs(state.gridX - 2000);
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

/**
 * Helper to draw the complex Red Emerald Pane
 */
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
 * Rugged Play Field Geometry
 * Mathematical geometric primitives and vector shapes.
 */
export const RuggedPlayFieldGeometry = {
  name: "Rugged Play Field Geometry",
  type: "Geometric",
};

// ============================================================================
// Flattened Module: Animations/North/index.tsx
// ============================================================================

/**
 * Rugged Play Field North Rendering
 * Handles the view towards the Foyer.
 */
export const drawRuggedPlayFieldNorth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = state.gridY - 2000;
  const scale = 400 / (Math.abs(dist) + 50);

  const doorW = 200 * scale;
  const doorH = 300 * scale;
  const doorX = width / 2 - doorW / 2;
  const doorY = horizon - doorH;

  // North Archway (to Foyer)
  ctx.strokeStyle = "#FFD700";
  ctx.lineWidth = 15 * scale;
  ctx.strokeRect(doorX, doorY, doorW, doorH);

  // Connection indicator
  ctx.fillStyle = "#000";
  ctx.fillRect(doorX + 2, doorY + 2, doorW - 4, doorH - 4);
};

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Rugged Play Field Pixelations
 * Low-resolution and retro-style pixel rendering.
 */
export const RuggedPlayFieldPixelations = {
  name: "Rugged Play Field Pixelations",
  type: "Pixelated",
};

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Rugged Play Field Polygons
 * Polygonal mesh rendering for structural elements.
 */
export const RuggedPlayFieldPolygons = {
  name: "Rugged Play Field Polygons",
  type: "Polygonal",
};

// ============================================================================
// Flattened Module: Animations/South/index.tsx
// ============================================================================

/**
 * Rugged Play Field South Rendering
 * Handles the view towards the Simulated Garden Area.
 */
export const drawRuggedPlayFieldSouth = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = state.gridY;
  const scale = 400 / (dist + 50);

  const doorW = 200 * scale;
  const doorH = 300 * scale;
  const doorX = width / 2 - doorW / 2;
  const doorY = horizon - doorH;

  // South Doorway (to Simulated Garden Area)
  ctx.strokeStyle = "#8B4513";
  ctx.lineWidth = 15 * scale;
  ctx.strokeRect(doorX, doorY, doorW, doorH);
};

// ============================================================================
// Flattened Module: Animations/West/index.tsx
// ============================================================================

/**
 * Rugged Play Field West Rendering
 * Handles the West Grand Arcade Red Emerald Sliding Door.
 */
export const drawRuggedPlayFieldWest = (ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, horizon: number) => {
  const dist = state.gridX;
  const scale = 400 / (dist + 50);

  const doorW = 200 * scale; // Total width for 2 panels
  const doorH = 300 * scale;
  const doorX = width / 2 - doorW / 2;
  const doorY = horizon - doorH;

  const progress = state.ruggedWestArcadeDoorProgress || 0;
  const paneW = doorW / 2;

  // Render Pocket Door Voids (where panels slide into)
  ctx.fillStyle = "#000";
  ctx.fillRect(doorX - paneW, doorY, paneW, doorH); // Left void
  ctx.fillRect(doorX + doorW, doorY, paneW, doorH); // Right void

  ctx.save();
  ctx.beginPath();
  ctx.rect(doorX - paneW, doorY, doorW + doorW, doorH);
  ctx.clip();

  // Left Pane (Red with Emerald/Gold detailing)
  const leftPaneX = doorX - paneW * progress;
  drawRedEmeraldPane(ctx, leftPaneX, doorY, paneW, doorH, scale);

  // Right Pane
  const rightPaneX = doorX + paneW + paneW * progress;
  drawRedEmeraldPane(ctx, rightPaneX, doorY, paneW, doorH, scale);

  ctx.restore();

  // Black Frame around the whole archway
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 10 * scale;
  ctx.strokeRect(doorX, doorY, doorW, doorH);
};

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const RuggedPlayFieldAnimations = {
  name: 'Rugged Play Field Animations',
};

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * Rugged Play Field Dimensions Description
 */
export const RUGGED_PLAY_FIELD_DIMENSIONS = {
  width: 2000,
  height: 2000,
  name: 'Rugged Play Field'
};

// ============================================================================
// Flattened Module: Description/index.tsx
// ============================================================================

export const RUGGED_PLAY_FIELD_DESCRIPTION = {
  name: "Rugged Play Field",
  location: "Rasta-Manor 1st Floor",
  description: "A large field with a distinctive circular rug, connecting the Foyer and the Simulated Garden Area.",
};

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/RuggedPlayFieldCollision.ts
// ============================================================================

export function handleRuggedPlayFieldCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  animalName: string
): { isBlocked: boolean; wallDesc: string; msg: string; nextArea?: GameState['area']; nextX_out?: number; nextY_out?: number; nextDirection?: Direction } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";
  let nextArea: GameState['area'] | undefined;
  let nextX_out: number | undefined;
  let nextY_out: number | undefined;
  let nextDirection: Direction | undefined;
  
  const width = AREA_DIMENSIONS.RuggedPlayField.width;
  const height = AREA_DIMENSIONS.RuggedPlayField.height;

  // Clamped coordinates
  const clampedX = Math.max(0, Math.min(width, nextX));
  const clampedY = Math.max(0, Math.min(height, nextY));

  // Doorways (Center at 1000, 20 feet wide; Side archways at y990-1010)
  const isAtNorthDoor = clampedX >= 990 && clampedX <= 1010;
  const isAtSouthDoor = clampedX >= 990 && clampedX <= 1010;
  const isAtWestArch = clampedY >= 990 && clampedY <= 1010;
  const isAtEastArch = clampedY >= 990 && clampedY <= 1010;

  // Boundary Checks
  if (clampedY >= height - 0.1 && !isAtNorthDoor) {
    isBlocked = true;
    wallDesc = "The North wall features a massive 2000-foot surface with a green and gold striped archway in the center leading back to the Foyer.";
  } else if (clampedY <= 0.1 && !isAtSouthDoor) {
    isBlocked = true;
    wallDesc = "The South wall features 990-foot segments of wood on either side of the 20-foot wide doorway leading to the Simulated Garden Area.";
  } else if (clampedX <= 0.1) {
    if (isAtWestArch) {
      wallDesc = "Ahead is the West Grand Arcade archway with a sliding glass door.";
    } else {
      isBlocked = true;
      wallDesc = "The West wall is covered in ceramic tiles with forest floor accents and a few patches of dark green ivy.";
    }
  } else if (clampedX >= width - 0.1) {
    if (isAtEastArch) {
      wallDesc = "Ahead is the East Grand Arcade archway with a sliding glass door.";
    } else {
      isBlocked = true;
      wallDesc = "The East wall is covered in ceramic tiles with forest floor accents and a few patches of dark green ivy.";
    }
  }

  // Rounded Rug at Center (1000, 1000)
  const rugX = 1000;
  const rugY = 1000;
  const rugRadius = 300;
  const distToRug = Math.sqrt(Math.pow(nextX - rugX, 2) + Math.pow(nextY - rugY, 2));
  const prevDistToRug = Math.sqrt(Math.pow(gridX - rugX, 2) + Math.pow(gridY - rugY, 2));
  
  if (distToRug <= rugRadius && prevDistToRug > rugRadius) {
    msg = RUGGED_PLAY_FIELD_DESCRIPTIONS.RUG.replace("Abigay", animalName);
  }

  return { isBlocked, wallDesc, msg, nextArea, nextX_out, nextY_out, nextDirection };
}

// ============================================================================
// Flattened Module: RuggedPlayFieldRenderer.tsx
// ============================================================================

export function drawRuggedPlayField(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area] || { width: GRID_SIZE, height: GRID_SIZE };
  const viewScale = width / currentDims.width;

  // Floor (Using centralized forest green tiles)
  const forestTile = TILES.find(t => t.id === 'ceramic_tile_forest')!;
  const scrollX = -state.gridX * viewScale;
  const scrollY = -state.gridY * viewScale;

  drawFloorTiling(ctx, forestTile, width, height - horizon, scrollX, scrollY, viewScale * 50);

  // Forest floor accents (brown and dark green patches)
  for (let i = 0; i < width; i += 100) {
    for (let j = horizon; j < height; j += 100) {
      if ((i + j) % 300 === 0) {
        ctx.fillStyle = "rgba(139, 69, 19, 0.2)"; // Saddle Brown
        ctx.beginPath();
        ctx.arc(i + 25, j + 25, 20, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Circular Rug (Centered at 1000, 1000 in game coordinates)
  const rugRadius = 300;
  const rugX = width / 2;
  const rugY = horizon + (height - horizon) / 2;

  ctx.save();
  ctx.fillStyle = "#ff0000";
  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRadius, rugRadius * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#008000";
  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRadius - 10, (rugRadius - 10) * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // High Ceiling
  ctx.save();
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, width, horizon * 0.3);
  
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  for (let i = 0; i < width; i += 200) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, horizon * 0.3);
    ctx.stroke();
  }
  ctx.restore();

  // Walls
  ctx.fillStyle = "#2E8B57"; // Sea Green
  ctx.fillRect(0, horizon * 0.3, width, horizon * 0.7);

  // Directional Animation Delegation
  if (state.direction === 'North') {
    drawRuggedPlayFieldNorth(ctx, width, height, state, horizon);
  } else if (state.direction === 'South') {
    drawRuggedPlayFieldSouth(ctx, width, height, state, horizon);
  } else if (state.direction === 'East') {
    drawRuggedPlayFieldEast(ctx, width, height, state, horizon);
  } else if (state.direction === 'West') {
    drawRuggedPlayFieldWest(ctx, width, height, state, horizon);
  }
}

// ============================================================================
// Flattened Module: index.tsx
// ============================================================================

export const RUGGED_PLAY_FIELD_CONFIG = {
  id: 'rugged-play-field',
  name: 'Rugged Play Field',
  description: 'A spacious area for physical activities and training.',
};
