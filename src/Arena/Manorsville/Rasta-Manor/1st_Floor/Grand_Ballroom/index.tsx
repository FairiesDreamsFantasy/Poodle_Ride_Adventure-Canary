/**
 * Rasta-Manor (1st_Floor): Grand_Ballroom
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, AREA_DIMENSIONS } from "../../../../../System/AI/In-Game/Logic/GameLogic";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Grand Ballroom 2-D Animations
 */
export const GrandBallroom2D = { name: 'Grand Ballroom 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Grand Ballroom 3-D Animations
 */
export const GrandBallroom3D = { name: 'Grand Ballroom 3-D' };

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
 * Grand Ballroom Color Palette
 */
export const GrandBallroomColorPalette = { name: 'Grand Ballroom Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Grand Ballroom Geometry Animations
 */
export const GrandBallroomGeometry = { name: 'Grand Ballroom Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Grand Ballroom Pixelation Animations
 */
export const GrandBallroomPixelations = { name: 'Grand Ballroom Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Grand Ballroom Polygon Animations
 */
export const GrandBallroomPolygons = { name: 'Grand Ballroom Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const GrandBallroomAnimations = {
  name: 'Grand Ballroom Animations',
};

// ============================================================================
// Flattened Module: GrandBallroomRenderer.tsx
// ============================================================================

/**
 * GRAND BALLROOM RENDERER
 * A reggae-themed ballroom with a city-at-night backdrop.
 */
export function drawGrandBallroom(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const currentDims = AREA_DIMENSIONS.GrandBallroom;

  ctx.save();

  // Floor (Dark green tiled)
  const tileSize = 50;
  ctx.fillStyle = '#004d00'; // Dark Green
  ctx.fillRect(0, horizon, width, height - horizon);
  
  ctx.strokeStyle = '#003300';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += tileSize) {
    ctx.beginPath();
    ctx.moveTo(x, horizon);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = horizon; y < height; y += tileSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Walls (City at Night)
  // Sky (Indigo)
  const skyGradient = ctx.createLinearGradient(0, 0, 0, horizon);
  skyGradient.addColorStop(0, '#000033'); // Deep Indigo
  skyGradient.addColorStop(1, '#000066');
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, horizon);

  // Horizon (Dark Green)
  ctx.fillStyle = '#002200';
  ctx.fillRect(0, horizon - 10, width, 10);

  // City Buildings (Black with Green Windows)
  ctx.fillStyle = '#000000';
  for (let i = 0; i < 10; i++) {
    const bWidth = 100 + Math.random() * 100;
    const bHeight = 150 + Math.random() * 200;
    const bX = i * 200;
    ctx.fillRect(bX, horizon - bHeight, bWidth, bHeight);

    // Windows (Green)
    ctx.fillStyle = '#00ff00';
    for (let wx = bX + 10; wx < bX + bWidth - 10; wx += 20) {
      for (let wy = horizon - bHeight + 10; wy < horizon - 10; wy += 30) {
        if (Math.random() > 0.3) {
          ctx.fillRect(wx, wy, 10, 15);
        }
      }
    }
    ctx.fillStyle = '#000000';
  }

  // Perimeter Walkway (90 feet wide)
  const walkwayWidth = (90 / currentDims.width) * width;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  // West
  ctx.fillRect(0, horizon, walkwayWidth, height - horizon);
  // East
  ctx.fillRect(width - walkwayWidth, horizon, walkwayWidth, height - horizon);
  // North
  ctx.fillRect(0, horizon, width, (90 / currentDims.height) * (height - horizon));
  // South
  ctx.fillRect(0, height - (90 / currentDims.height) * (height - horizon), width, (90 / currentDims.height) * (height - horizon));

  // Glass Barrier with Rainbow Designs
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.lineWidth = 2;
  const barrierY = horizon + 50;
  ctx.beginPath();
  ctx.moveTo(walkwayWidth, barrierY);
  ctx.lineTo(width - walkwayWidth, barrierY);
  ctx.stroke();

  // Rainbow accents on barrier
  const colors = ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee'];
  for (let x = walkwayWidth; x < width - walkwayWidth; x += 100) {
    colors.forEach((color, idx) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.arc(x + 50, barrierY, 10 + idx * 5, Math.PI, 0);
      ctx.stroke();
    });
  }

  // Brass Top
  ctx.strokeStyle = '#d4af37'; // Gold/Brass
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(walkwayWidth, barrierY - 5);
  ctx.lineTo(width - walkwayWidth, barrierY - 5);
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/GrandBallroomCollision.ts
// ============================================================================

export interface CollisionResult {
  isBlocked: boolean;
  wallDesc: string;
}

/**
 * Handles collision logic specifically for the Grand Ballroom.
 * Features solid marble walls and high archways to the Foyer at the Sky level.
 */
export const handleGrandBallroomCollision = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar' | 'Mezzanine',
  state?: any
): CollisionResult => {
  const currentDims = AREA_DIMENSIONS['GrandBallroom'] || { width: 2000, height: 2000 };
  let isBlocked = false;
  let wallDesc = "";

  const isSky = level === 'Sky';

  // Basic boundary checks
  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    // Archways to Foyer at Sky level (West wall)
    const isAtWestSkyArchNorth = isSky && nextX <= 0 && nextY >= 1984 && nextY <= 1994;
    const isAtWestSkyArchSouth = isSky && nextX <= 0 && nextY >= 0 && nextY <= 10;
    
    // South door to East Grand Arcade (Southeast corner)
    const isAtSouthDoor = level === 'Floor' && nextY <= 0 && nextX >= 1980 && nextX <= 2000;

    // East door to Employees' Living Quarters (y=490 to 510)
    const isAtEastDoor = level === 'Floor' && nextX >= currentDims.width && nextY >= 485 && nextY <= 515;
    
    if (isAtWestSkyArchNorth || isAtWestSkyArchSouth || isAtSouthDoor) {
      isBlocked = false;
    } else if (isAtEastDoor) {
      const animal = state ? state.ridingAnimal : null;
      const isRiding = animal && animal !== "";
      
      if (!isRiding) {
        // Human is on foot, can walk through 8-foot doors easily
        isBlocked = false;
      } else {
        const isLegacy = (animal === "Legacy Poodle" || animal === "legacy");
        const hasAdjustment = isLegacy;
        
        let headHeight = 10.0; // Default for Abigay
        if (animal === 'Anninne-Amelia Rose Julisus') {
          headHeight = 10.5;
        } else if (animal === 'Dymond Daisy Qin-Reynolds') {
          headHeight = 8.5;
        } else if (animal === 'Abigail Marigold Kenyatta') {
          headHeight = 8.0;
        } else if (isLegacy) {
          headHeight = 7.25;
        }

        if (!hasAdjustment) {
          isBlocked = true;
          wallDesc = `The 8-foot doorway is too low. You are riding ${animal}, which keeps her majestic head perched locked and upright at ${headHeight} feet as an intentional form of art. Because she does not adjust her head when you lean forward, she cannot pass.`;
        } else {
          if (state && state.isLeaning) {
            if (headHeight <= 8.0) {
              isBlocked = false;
            } else {
              isBlocked = true;
              wallDesc = `Even with head adjustment, your massive legacy poodle at ${headHeight} feet cannot squeeze through this 8-foot doorway.`;
            }
          } else {
            isBlocked = true;
            wallDesc = `The door frame is 8 feet tall. Although your legacy poodle is 7.25 feet tall, you must lean forward (duck) to guide her majestic head through safely.`;
          }
        }
      }
    } else {
      isBlocked = true;
      if (nextY >= currentDims.height) wallDesc = "The North wall of the Grand Ballroom is solid marble.";
      else if (nextY <= 0) wallDesc = "The South wall of the Grand Ballroom is solid marble, except for the Southeast archway.";
      else if (nextX >= currentDims.width) wallDesc = "The East wall of the Grand Ballroom is solid marble.";
      else if (nextX <= 0) wallDesc = "The West wall of the Grand Ballroom is solid marble, except for the high archways to the Foyer.";
    }
  }

  return { isBlocked, wallDesc };
};
