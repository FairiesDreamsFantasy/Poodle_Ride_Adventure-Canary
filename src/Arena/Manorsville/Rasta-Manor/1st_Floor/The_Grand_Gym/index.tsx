/**
 * Rasta-Manor (1st_Floor): The_Grand_Gym
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { TILES, WALL_PANELS } from "../../../../../System/Building_Blocks/BlocksConstants";
import { drawFloorTiling } from "../../../../../System/Engine/Science/Graphical_Renderer/General";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * The Grand Gym 2-D Animations
 */
export const TheGrandGym2D = { name: 'The Grand Gym 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * The Grand Gym 3-D Animations
 */
export const TheGrandGym3D = { name: 'The Grand Gym 3-D' };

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
 * The Grand Gym Color Palette
 */
export const TheGrandGymColorPalette = { name: 'The Grand Gym Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * The Grand Gym Geometry Animations
 */
export const TheGrandGymGeometry = { name: 'The Grand Gym Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * The Grand Gym Pixelation Animations
 */
export const TheGrandGymPixelations = { name: 'The Grand Gym Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * The Grand Gym Polygon Animations
 */
export const TheGrandGymPolygons = { name: 'The Grand Gym Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const TheGrandGymAnimations = {
  name: 'The Grand Gym Animations',
};

// ============================================================================
// Flattened Module: GrandGymRenderer.ts
// ============================================================================

export function drawGrandGym(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const { gridX, gridY } = state;
  const viewScale = 0.5;

  // Background
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  const offsetX = width / 2 - (gridX * viewScale);
  const offsetY = height / 2 - (gridY * viewScale);
  ctx.translate(offsetX, offsetY);

  // Orange & White Grid Floor (2000x2000)
  const gymWidth = 2000;
  const gymHeight = 2000;
  
  const whiteTile = TILES.find(t => t.id === 'ceramic_tile_white')!;
  drawFloorTiling(ctx, whiteTile, gymWidth * viewScale, gymHeight * viewScale, 0, 0, viewScale * 50);

  ctx.strokeStyle = '#ff8c00'; // Orange borders for the grand grid
  ctx.lineWidth = 2;
  const step = 200 * viewScale;
  for (let i = 0; i <= gymWidth * viewScale; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, gymHeight * viewScale);
    ctx.stroke();
  }
  for (let j = 0; j <= gymHeight * viewScale; j += step) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(gymWidth * viewScale, j);
    ctx.stroke();
  }

  // Walls (White with colorful circles)
  ctx.fillStyle = '#ffffff';
  // Simplified wall boundaries
  ctx.fillRect(-10, -10, gymWidth * viewScale + 20, 10);
  ctx.fillRect(-10, gymHeight * viewScale, gymWidth * viewScale + 20, 10);
  ctx.fillRect(-10, 0, 10, gymHeight * viewScale);
  ctx.fillRect(gymWidth * viewScale, 0, 10, gymHeight * viewScale);

  // Shiny colorful circles on walls
  const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0000', '#00ff00'];
  ctx.globalAlpha = 0.6;
  for(let i=0; i<100; i++) {
     const cx = Math.sin(i * 123.45) * gymWidth * viewScale;
     const cy = Math.cos(i * 456.78) * gymHeight * viewScale;
     ctx.fillStyle = colors[i % colors.length];
     ctx.beginPath();
     ctx.arc(cx, cy, 5 * (1 + Math.sin(time/1000 + i)), 0, Math.PI * 2);
     ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Padded Panels (Centralized Blocks)
  const padded = WALL_PANELS.find(p => p.id === 'padded_panel_gym')!;
  ctx.fillStyle = padded.color || '#ffffff';
  // Draw some padding at corners or edges
  ctx.fillRect(0, 0, 10, 100); 

  ctx.restore();
}

// ============================================================================
// Flattened Module: GymConstants.ts
// ============================================================================

export const GYM_WIDTH = 2000;

export const GYM_HEIGHT = 2000;

// Door to West Grand Arcade (North end)
export const TO_ARCADE_X_MIN = 1980;

export const TO_ARCADE_X_MAX = 2000;

export const TO_ARCADE_Y = 2000;

// Archway to Narrow Dressage Gym (West end - Center)
export const TO_DRESSAGE_X = 1;

export const TO_DRESSAGE_Y_MIN = 990;

export const TO_DRESSAGE_Y_MAX = 1010;

export const GYM_DESCRIPTIONS = {
  START: "You are in The Grand Gym, a massive 2000x2000 foot arena designed for play, practice, and high jumps. The flooring is a white grid with vibrant orange borders.",
  WALLS: "The walls are white, decorated with scattered shiny, colorful circles that catch the impact-protected lights above.",
  SOUTH_BENCHES: "A long row of benches stretches 2000 feet along the South wall of the gym.",
  SOUTH_WINDOWS: "Windows along the South wall provide a view into the Meditation Hall's Library below.",
  ARCADE_ARCH: "A pixelated archway depicting outer space with planets and a rocket ship against an ultra-black background leads North to the West Grand Arcade.",
};

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/GymCollision.ts
// ============================================================================

export function handleGymCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar'
): { isBlocked: boolean; wallDesc: string; msg: string } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";

  // Benches at the South
  if (nextY <= 20) {
    isBlocked = true;
    wallDesc = "Long benches line the south wall, providing a place for viewers to enjoy the gym activities.";
    return { isBlocked, wallDesc, msg };
  }

  // Boundary Checks
  if (nextX < 0 || nextX > GYM_WIDTH || nextY < 0 || nextY > GYM_HEIGHT) {
    const isAtArcadeArch = nextY >= GYM_HEIGHT && nextX >= TO_ARCADE_X_MIN && nextX <= TO_ARCADE_X_MAX;
    const isAtDressageArch = nextX <= 0 && nextY >= TO_DRESSAGE_Y_MIN && nextY <= TO_DRESSAGE_Y_MAX;

    if (isAtArcadeArch || isAtDressageArch) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= GYM_HEIGHT) {
        wallDesc = "You reach the North wall of the gym. It's white with colorful circles. The archway to the arcade is at the far East end.";
      } else if (nextY <= 0) {
        wallDesc = `A 2000-foot row of benches lines the South wall here. Windows above overlook the Meditation Hall's Library.`;
      } else if (nextX >= GYM_WIDTH) {
        wallDesc = "The East wall is a solid white surface with shiny colorful circles, stretching 2000 feet.";
      } else if (nextX <= 0) {
        if (nextY < TO_DRESSAGE_Y_MIN) {
          wallDesc = "This 990-foot segment of the West wall is white with colorful circles. Benches for spectators line the perimeter here.";
        } else if (nextY > TO_DRESSAGE_Y_MAX) {
          wallDesc = "This 990-foot segment of the West wall is white with colorful circles. The archway to the Narrow Dressage Gym is in the center.";
        }
      }
    }
  }

  return { isBlocked, wallDesc, msg };
}
