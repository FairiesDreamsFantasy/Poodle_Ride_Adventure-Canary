/**
 * Rasta-Manor (1st_Floor): Foyer
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, GRID_SIZE } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { renderRainbowSlidingDoors } from "../../../../../System/Building_Blocks/Doors/Crafted/Rainbow_Sliding_Doors";
import { TILES } from "../../../../../System/Building_Blocks/BlocksConstants";
import { drawSkyFoyerMezzanine } from "../../Mezzanine_For_1st_Floor/Sky_Foyer";
import { drawTarcistRamp } from "../../../../../System/Engine/Science/Graphical_Renderer/Tarsis_Effects/TarsisEffectsList";
import { Direction } from "../../../../../types";
import { FOYER_DESCRIPTIONS } from "../../../../../Description_List/F/Foyer";
import { FOYER_OBSTACLES } from "../../../../../System/Engine/Core/O/Obstacles";

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * Rasta-Manor: Foyer Dimensions
 * Precise spatial measurements for the Foyer and Sky Ramp.
 */
export const FOYER_DIMENSIONS = {
  skyRampWidth: 19.5, // feet
  rampLength: 680,   // feet
  rampYMin: 1320,
  rampYMax: 2000,
  skyLandingYMin: 1300,
  skyLandingYMax: 1320,
  tarcistTeleportWidth: 19.5,
};

// ============================================================================
// Flattened Module: Description/index.tsx
// ============================================================================

export const FOYER_DESCRIPTION = {
  name: "Foyer",
  location: "Rasta-Manor 1st Floor",
  description: "The grand entrance hall of Rasta-Manor, featuring the Tarcist teleportation zone and the starting point for the adventure.",
};

// ============================================================================
// Flattened Module: FoyerConstants.ts
// ============================================================================

export const RAMP_X_MAX = 20.5;

export const RAMP_Y_MIN = 1320;

// Top of ramp (Sky end - South)
export const RAMP_Y_MAX = 2000;

// Bottom of ramp (Floor end - North) - 680 feet long

export const SKY_LANDING_X_MIN = 0;

export const SKY_LANDING_X_MAX = 20;

export const SKY_LANDING_Y_MIN = 1300;

export const SKY_LANDING_Y_MAX = 1320;

export const CELLAR_RAMP_X_MIN = 0;

export const CELLAR_RAMP_X_MAX = 20;

export const CELLAR_RAMP_Y_MIN = 1320;

export const CELLAR_RAMP_Y_MAX = 2000;

export const CELLAR_LANDING_X_MIN = 0;

export const CELLAR_LANDING_X_MAX = 20;

export const CELLAR_LANDING_Y_MIN = 1300;

export const CELLAR_LANDING_Y_MAX = 1320;

export const SW_RECT_X_MAX = 20;

export const SW_RECT_Y_MAX = 1320;

export const RAMP_WALL_X = 20;

export const RAMP_WALL_Y_MIN = 1320;

export const RAMP_WALL_Y_MAX = 2000;

// Tarcist Teleportation Zones
export const SKY_TARCIST_WIDTH = 19.5;

export const CELLAR_TARCIST_WIDTH = 16;

export const FOYER_FLOOR_WARP_Y_MIN = 1920;

export const FOYER_FLOOR_WARP_Y_MAX = 1980;

export const FOYER_SKY_WARP_Y_MIN = 1340;

export const FOYER_SKY_WARP_Y_MAX = 1400;

export const PLAYGROUND_WARP_X_MIN_SKY = 2000 - SKY_TARCIST_WIDTH;

export const PLAYGROUND_WARP_Y_LOW_MIN = 1341;

export const PLAYGROUND_WARP_Y_LOW_MAX = 1360.5;

export const PLAYGROUND_WARP_Y_HIGH_MIN = 1959.5;

export const PLAYGROUND_WARP_Y_HIGH_MAX = 1979;

// Cellar Tarcist Teleportation Zones
export const CELLAR_FLOOR_WARP_Y_MIN = 1341;

export const CELLAR_FLOOR_WARP_Y_MAX = 1357;

export const CELLAR_B1_WARP_Y_MIN = 1963;

export const CELLAR_B1_WARP_Y_MAX = 1979;

// ============================================================================
// Flattened Module: FoyerRenderer.tsx
// ============================================================================

const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export function drawFoyer(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';
  const isUpper = state.level === 'Sky';
  const isCellar = state.level === 'Cellar';

  const pinkTile = TILES.find(t => t.id === 'ceramic_tile_pink')!;
  const whiteTile = TILES.find(t => t.id === 'ceramic_tile_white')!;

  ctx.save();
  
  // Perspective Lines for floor and ceiling (Reduced for performance)
  ctx.strokeStyle = isNight ? '#111111' : '#333333';
  ctx.lineWidth = 2;
  const perspectiveLimit = state.pixelRatio < 1 ? 5 : 10;
  for (let i = -perspectiveLimit; i <= perspectiveLimit; i++) {
    const xOffset = i * (2000 / perspectiveLimit);
    // Floor lines
    ctx.beginPath();
    ctx.moveTo(width / 2, horizon);
    ctx.lineTo(width / 2 + xOffset, height);
    ctx.stroke();
    
    // Ceiling lines
    ctx.beginPath();
    ctx.moveTo(width / 2, horizon);
    ctx.lineTo(width / 2 + xOffset, 0);
    ctx.stroke();
  }

  // Floor (Pink and White Checked - Iconic 2000x2000 feet design)
  const floorPerspective = isUpper ? 300 : 500;
  const floorZLimit = state.pixelRatio < 1 ? 10 : 20;
  const xTiles = 10;
  for (let z = floorZLimit; z > 0; z--) {
    const y1 = horizon + (1 / z) * floorPerspective;
    const y2 = z === 1 ? height : horizon + (1 / (z - 1)) * floorPerspective;
    const h = y2 - y1;
    
    for (let x = 0; x < xTiles; x++) {
      const x1 = (x / xTiles) * width;
      const x2 = ((x + 1) / xTiles) * width;
      const w = x2 - x1;
      
      const isPink = (z + x) % 2 === 0;
      const baseColor = isPink ? pinkTile.color : whiteTile.color;
      
      if (isNight) {
        ctx.fillStyle = isPink ? (isUpper ? '#993366' : '#883344') : '#444444';
      } else if (isEvening) {
        ctx.fillStyle = isPink ? (isUpper ? '#aa3366' : '#993355') : '#555555';
      } else {
        ctx.fillStyle = isPink ? (isUpper ? '#ffcce0' : baseColor) : baseColor;
      }
      ctx.fillRect(x1, y1, w, h);
    }
  }

  // Ceiling (Polygons - High-quality craftsmanship with solid white and 75 skylights)
  for (let z = 20; z > 0; z--) {
    const y1 = horizon - (1 / z) * 500;
    const y2 = z === 1 ? 0 : horizon - (1 / (z - 1)) * 500;
    const h = y1 - y2;
    
    ctx.fillStyle = z % 2 === 0 ? (isNight ? '#222222' : '#111111') : (isNight ? '#333333' : '#1a1a1a');
    ctx.fillRect(0, y2, width, h);
  }

  // Gentle Glow Lighting
  ctx.save();
  ctx.globalAlpha = isNight ? 0.3 : 0.1;
  const glow = ctx.createRadialGradient(width/2, horizon, 0, width/2, horizon, 400);
  glow.addColorStop(0, isNight ? '#ffffcc' : '#ffffaa');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // Draw Tarcist Ramp visuals
  drawTarcistRamp(ctx, width, height, horizon, state, isUpper, isCellar);

  // Walls with Rainbow Stripes (Reduced for performance)
  ctx.save();
  ctx.globalAlpha = isNight ? 0.2 : (isEvening ? 0.5 : 0.8);
  const stripeLimit = state.pixelRatio < 1 ? 3 : RAINBOW_COLORS.length;
  const stripeWidth = (width * 0.2) / stripeLimit;
  for (let i = 0; i < stripeLimit; i++) {
    const color = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
    
    // Left Wall
    ctx.fillStyle = color;
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    if (state.pixelRatio >= 1) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fillRect(i * stripeWidth, 0, stripeWidth / 2, height);
    }
    
    // Right Wall
    ctx.fillStyle = color;
    ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth, height);
    if (state.pixelRatio >= 1) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth / 2, height);
    }
  }
  ctx.restore();

  // Southwest Rectangle Area LED Lights
  if (state.gridX <= 8 && state.gridY <= 828) {
    ctx.save();
    for (let y = 0; y <= 828; y += 30) {
      const z = (GRID_SIZE - y) / 40;
      const screenY = horizon - (1 / z) * 200;
      if (screenY > 0 && screenY < horizon) {
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ffffff";
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(width * 0.05, screenY, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Wall, Doors and Windows at y760 (North) and y36 (South)
  const drawWallWithOpenings = (yPos: number, isNorth: boolean) => {
    const dist = Math.abs(state.gridY - yPos);
    if (dist > 100) return;

    ctx.save();
    const scale = 400 / (dist + 50);
    const wallY = horizon - 150 * scale;
    const wallH = 300 * scale;
    const wallW = width;
    
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, wallY, wallW, wallH);

    // Repeating Doors and Windows
    const numOpenings = 5;
    const openingW = (width / numOpenings) * 0.4;
    for (let i = 0; i < numOpenings; i++) {
      const centerX = (i + 0.5) * (width / numOpenings);
      const doorX = centerX - openingW / 2;
      const doorH = wallH * 0.6;
      const doorY = wallY + wallH - doorH;

      // Special Center Door (20-foot format)
      if (i === 2) {
        const centerDoorW = 200 * scale;
        const centerDoorX = width / 2 - centerDoorW / 2;
        
        if (isNorth) {
          // Stateful Blue Sliding Doors (Resolving Pseudoscience)
          renderRainbowSlidingDoors(ctx, {
            x: centerDoorX,
            y: doorY,
            width: centerDoorW,
            height: doorH,
            openProgress: state.blueDoorProgress,
            frameColor: '#00008b', // Deep Blue Frame
            glassColor: 'rgba(0, 0, 255, 0.4)' // Blue Glass
          });
        } else {
          ctx.fillStyle = "#ff00ff";
          ctx.fillRect(centerDoorX, doorY, centerDoorW, doorH);
        }
        
        // Artwork in Sky Foyer (North Wall)
        if (isUpper && isNorth) {
          const artX = width * 0.8;
          const artY = wallY + 50 * scale;
          const artW = 100 * scale;
          const artH = 80 * scale;
          
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(artX, artY, artW, artH);
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2 * scale;
          ctx.strokeRect(artX, artY, artW, artH);
          ctx.fillStyle = "#000000";
          ctx.font = `${10 * scale}px sans-serif`;
          ctx.fillText("Lions & Rabbits", artX + 5 * scale, artY + 20 * scale);
        }
      } else {
        // Regular Doors
        ctx.fillStyle = isNorth ? "#0000ff" : "#ff00ff";
        ctx.fillRect(doorX, doorY, openingW, doorH);
      }
      
      // Window above door
      const winH = wallH * 0.3;
      const winY = wallY + 10 * scale;
      ctx.fillStyle = "rgba(173, 216, 230, 0.6)";
      ctx.fillRect(doorX, winY, openingW, winH);
      
      // Window frame
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(doorX, winY, openingW, winH);
    }
    ctx.restore();
  };

  if (state.direction === 'North' && state.gridY >= 1900) drawWallWithOpenings(2000, true);
  
  if (state.direction === 'South' && state.gridY <= 100) {
    const dist = Math.abs(state.gridY - 36);
    if (dist <= 100) {
      ctx.save();
      const scale = 400 / (dist + 50);
      const wallY = horizon - 150 * scale;
      const wallH = 300 * scale;
      
      // Ultra smooth green wall
      ctx.fillStyle = "#2E8B57"; // Sea Green
      ctx.fillRect(0, wallY, width, wallH);

      // Wide Archway
      const archCenterX = width / 2;
      const archW = 300 * scale;
      const archH = 200 * scale;
      
      ctx.fillStyle = "#000000"; // Inside archway
      ctx.beginPath();
      ctx.moveTo(archCenterX - archW / 2, wallY + wallH);
      ctx.lineTo(archCenterX - archW / 2, wallY + wallH - archH);
      ctx.arc(archCenterX, wallY + wallH - archH, archW / 2, Math.PI, 0);
      ctx.lineTo(archCenterX + archW / 2, wallY + wallH);
      ctx.fill();

      // Striped green and gold horizontal stripes on the archway frame
      ctx.lineWidth = 10 * scale;
      for (let i = 0; i < 10; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "#008000" : "#FFD700";
        ctx.beginPath();
        ctx.arc(archCenterX, wallY + wallH - archH, archW / 2 + i * 2 * scale, Math.PI, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // East Wall Artwork (Grand Tapestry)
  if (state.direction === 'East') {
    const dist = Math.abs(state.gridX - 2000);
    if (dist <= 100) {
      const scale = 400 / (dist + 50);
      const artW = 400 * scale;
      const artH = 300 * scale;
      const artX = width / 2 - artW / 2;
      const artY = horizon - artH / 2;

      if (isUpper) {
        ctx.fillStyle = "#8b4513"; // Brown tapestry
        ctx.fillRect(artX, artY, artW, artH);
        ctx.strokeStyle = "#d4af37";
        ctx.lineWidth = 5 * scale;
        ctx.strokeRect(artX, artY, artW, artH);
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold ${20 * scale}px sans-serif`;
        ctx.fillText("Grand Tapestry", artX + 20 * scale, artY + 50 * scale);
      }
    }
  }

  // New Wall at x8, y1950-1992
  if (state.gridX <= 20 && state.gridY >= 1950 && state.gridY <= 2000) {
    ctx.save();
    const wallX = width * 0.2; 
    const wallY = horizon - 225;
    const wallW = 10;
    const wallH = 450;
    ctx.fillStyle = "#555555";
    ctx.fillRect(wallX, wallY, wallW, wallH);
    for (let i = 0; i < 22; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#add8e6" : "#000000";
      ctx.beginPath();
      ctx.moveTo(wallX, wallY + i * 20);
      ctx.lineTo(wallX + wallW, wallY + i * 20 + 10);
      ctx.lineTo(wallX, wallY + i * 20 + 20);
      ctx.fill();
    }
    ctx.restore();
  }

  // Upper Foyer Perimeter Walkway (Sky Level)
  if (isUpper) {
    drawSkyFoyerMezzanine(ctx, width, height, state, time, horizon, isNight, isEvening);
  }

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/FoyerCollision.ts
// ============================================================================

export const handleFoyerCollision = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  direction: Direction,
  dims: { width: number, height: number },
  state?: any
) => {
  let isBlocked = false;
  let wallDesc = "";
  let nextLevel = level;
  let isRampStep = false;
  let isDescending = false;
  let msg = "";

  const doorMin = 990;
  const doorMax = 1010;

  // Clamped coordinates for safer boundary checks
  const clampedX = Math.max(0, Math.min(dims.width, nextX));
  const clampedY = Math.max(0, Math.min(dims.height, nextY));

  // Sky Ramp Footprint - Only active if using the warp zone logic
  const onSkyRamp = (level === 'Sky' && gridX >= 0 && gridX <= SKY_TARCIST_WIDTH && gridY >= FOYER_SKY_WARP_Y_MIN && gridY <= FOYER_SKY_WARP_Y_MAX) ||
                    (level === 'Floor' && gridX >= 0 && gridX <= SKY_TARCIST_WIDTH && gridY >= FOYER_FLOOR_WARP_Y_MIN && gridY <= FOYER_FLOOR_WARP_Y_MAX) ||
                    (state?.doorwayStep > 0 && gridX >= 0 && gridX <= SKY_TARCIST_WIDTH);
  
  const nextOnSkyRamp = (level === 'Sky' && nextX >= 0 && nextX <= SKY_TARCIST_WIDTH && nextY >= FOYER_SKY_WARP_Y_MIN && nextY <= FOYER_SKY_WARP_Y_MAX) ||
                        (level === 'Floor' && nextX >= 0 && nextX <= SKY_TARCIST_WIDTH && nextY >= FOYER_FLOOR_WARP_Y_MIN && nextY <= FOYER_FLOOR_WARP_Y_MAX) ||
                        (state?.doorwayStep > 0 && nextX >= 0 && nextX <= SKY_TARCIST_WIDTH);
  
  // Cellar Tarcist Footprint
  const onCellarTarcist = (level === 'Floor' && gridX >= 0 && gridX <= CELLAR_TARCIST_WIDTH && gridY >= CELLAR_FLOOR_WARP_Y_MIN && gridY <= CELLAR_FLOOR_WARP_Y_MAX) ||
                          (level === 'Cellar' && gridX >= 0 && gridX <= CELLAR_TARCIST_WIDTH && gridY >= CELLAR_B1_WARP_Y_MIN && gridY <= CELLAR_B1_WARP_Y_MAX);

  const nextOnCellarTarcist = (level === 'Floor' && nextX >= 0 && nextX <= CELLAR_TARCIST_WIDTH && nextY >= CELLAR_FLOOR_WARP_Y_MIN && nextY <= CELLAR_FLOOR_WARP_Y_MAX) ||
                              (level === 'Cellar' && nextX >= 0 && nextX <= CELLAR_TARCIST_WIDTH && nextY >= CELLAR_B1_WARP_Y_MIN && nextY <= CELLAR_B1_WARP_Y_MAX);
  
  const onCellarRamp = (level === 'Cellar' && gridX >= CELLAR_RAMP_X_MIN && gridX <= CELLAR_RAMP_X_MAX && gridY >= CELLAR_RAMP_Y_MIN && gridY <= CELLAR_RAMP_Y_MAX);
  const nextOnCellarRamp = (level === 'Cellar' && nextX >= CELLAR_RAMP_X_MIN && nextX <= CELLAR_RAMP_X_MAX && nextY >= CELLAR_RAMP_Y_MIN && nextY <= CELLAR_RAMP_Y_MAX);
  
  const onSkyLanding = (level === 'Sky' && gridX >= SKY_LANDING_X_MIN && gridX <= SKY_LANDING_X_MAX && gridY >= SKY_LANDING_Y_MIN && gridY <= SKY_LANDING_Y_MAX);
  const nextOnSkyLanding = (level === 'Sky' && nextX >= SKY_LANDING_X_MIN && nextX <= SKY_LANDING_X_MAX && nextY >= SKY_LANDING_Y_MIN && nextY <= SKY_LANDING_Y_MAX);

  const onCellarLanding = (level === 'Floor' && gridX >= CELLAR_LANDING_X_MIN && gridX <= CELLAR_LANDING_X_MAX && gridY >= CELLAR_LANDING_Y_MIN && gridY <= CELLAR_LANDING_Y_MAX);
  const nextOnCellarLanding = (level === 'Floor' && nextX >= CELLAR_LANDING_X_MIN && nextX <= CELLAR_LANDING_X_MAX && nextY >= CELLAR_LANDING_Y_MIN && nextY <= CELLAR_LANDING_Y_MAX);

  if (onSkyRamp || onCellarTarcist) {
    // Warp zones are open, logic is handled in Transitions.ts
    isRampStep = true;
    isDescending = (onSkyRamp && direction === 'South') || (onCellarTarcist && direction === 'North');
  } else if (onCellarRamp) {
    if (nextX > CELLAR_RAMP_X_MAX) {
      isBlocked = true;
      wallDesc = "You bumped into the side railing of the cellar ramp.";
    } else if (nextY > CELLAR_RAMP_Y_MAX) {
      // Moving North from ramp -> Enter Cellar
      msg = "You have reached the bottom of the cellar ramp. You are now in the Cellar.";
      nextLevel = 'Cellar';
    } else if (nextY < CELLAR_RAMP_Y_MIN) {
      // Moving South from ramp -> Ascend to Floor Landing (Cellar Landing)
      msg = "You have reached the top of the cellar ramp and enter the cellar landing. You are back on the Floor Foyer.";
      nextLevel = 'Floor';
    } else {
      // Exclude landing boundaries for beeps
      isRampStep = nextY > CELLAR_RAMP_Y_MIN && nextY < CELLAR_RAMP_Y_MAX && (direction === 'North' || direction === 'South');
      isDescending = direction === 'North';
    }
  } else {
    // Entering Sky Ramp from Sky Landing (South end, moving North to descend)
    if (level === 'Sky' && onSkyLanding) {
      const enteringSkyRampFromSky = (nextX >= 0 && nextX <= RAMP_X_MAX && nextY > SKY_LANDING_Y_MAX);
      if (enteringSkyRampFromSky) {
        isRampStep = nextY >= 1341 && nextY <= 1979;
        isDescending = true; // North is descending
        nextLevel = 'Sky';
      }
    }

    // Entering Cellar Ramp from Floor Landing (South end of ramp, moving North to descend)
    if (level === 'Floor' && onCellarLanding) {
      const enteringCellarRamp = (nextX >= 0 && nextX <= RAMP_X_MAX && nextY > CELLAR_LANDING_Y_MAX);
      if (enteringCellarRamp) {
        isRampStep = true;
        isDescending = true; // North is descending into cellar
        nextLevel = 'Cellar';
      }
    }

    // Entering Cellar Ramp from Cellar
    if (level === 'Cellar') {
      const enteringCellarRampFromCellar = (nextX >= CELLAR_RAMP_X_MIN && nextX <= CELLAR_RAMP_X_MAX && nextY < CELLAR_RAMP_Y_MIN);
      if (enteringCellarRampFromCellar) {
        isRampStep = true;
        isDescending = false; // South is ascending back to floor
        nextLevel = 'Cellar';
      }
    }
  }

  // Sky Foyer Central Opening
  if (nextLevel === 'Sky' && !onSkyRamp && !nextOnSkyRamp) {
    const centerMin = Math.floor(dims.width * 0.045);
    const centerMax = Math.floor(dims.width * 0.955);
    const nextInCenter = nextX > centerMin && nextX < centerMax && nextY > centerMin && nextY < centerMax;
    if (nextInCenter) {
      isBlocked = true;
      wallDesc = "A glass barrier with a shiny brass rail prevents you from falling into the center of the foyer. The perimeter is 7280 feet around the opening. Core Tip: You can effortlessly go around this glass barrier by following the perimeter walkway.";
    }
  }

  // Obstacles
  FOYER_OBSTACLES.forEach(obs => {
    // Check both current level and proposed next level for obstacles to handle transitions safely
    if (obs.level && obs.level !== level && obs.level !== nextLevel) return;
    
    // Ramp walls (restricted to archway/landing clearances)
    if (obs.id === 'ramp_wall_right' || obs.id === 'ramp_wall_left') {
      const isNWLanding = clampedY > 1980 && clampedY <= 2000;
      const isSkyArchway = clampedY >= 1320 && clampedY < 1341;
      if (isNWLanding || isSkyArchway) return;
    }
    
    // Cellar Door Passage (Precisely 16 feet wide at y1320)
    if (obs.id === 'cellar_door_wall') {
      if (clampedX >= 3 && clampedX <= 18) {
        // Allow passage through the 16-foot wide door
        return;
      }
      // Otherwise, hit the wall segments on the left/right (x1-2 and x19-20)
    }

    if (obs.isWall) {
      if (obs.xMin === obs.xMax) {
        if (((gridX < obs.xMin && clampedX >= obs.xMin) || (gridX > obs.xMin && clampedX <= obs.xMin)) && clampedY >= obs.yMin && clampedY <= obs.yMax) {
          isBlocked = true;
          wallDesc = obs.description;
        }
      } else if (obs.yMin === obs.yMax) {
        if (((gridY < obs.yMin && clampedY >= obs.yMin) || (gridY > obs.yMin && clampedY <= obs.yMin)) && clampedX >= obs.xMin && clampedX <= obs.xMax) {
          isBlocked = true;
          wallDesc = obs.description;
        }
      }
    } else {
      if (clampedX >= obs.xMin && clampedX <= obs.xMax && clampedY >= obs.yMin && clampedY <= obs.yMax) {
        isBlocked = true;
        wallDesc = obs.description;
      }
    }
  });

  // Boundary Check
  if (nextX < 0 || nextX >= dims.width || nextY < 0 || nextY >= dims.height) {
    if (nextOnSkyRamp || nextOnCellarTarcist) {
       return { isBlocked: false, wallDesc: "", nextLevel, isRampStep, isDescending, msg };
    }
    // West Transitions - Use nextLevel to allow exits immediately after landing
    const isAtWestDoorNW = nextLevel === 'Floor' && clampedX <= 0 && clampedY >= 1980 && clampedY <= 2000;
    const isAtWestFloorArchwayMid = nextLevel === 'Floor' && clampedX <= 0 && clampedY >= 410 && clampedY <= 430;
    // Precise Sky Archway detection (1320-1340 as requested)
    const isAtWestSkyArchway = (nextLevel === 'Sky' || (nextLevel === 'Floor' && gridX <= 20.5 && clampedY >= 1320 && clampedY <= 1340)) && clampedX <= 0 && clampedY >= 1320 && clampedY <= 1340;

    // East Transitions (Ballroom connections at Sky level only)
    const isAtEastSkyArchwayNorth = nextLevel === 'Sky' && clampedX >= dims.width && clampedY >= 1980 && clampedY <= 2000;
    const isAtEastSkyArchwaySouth = nextLevel === 'Sky' && clampedX >= dims.width && clampedY >= 0 && clampedY <= 20;

    // North/South Doors (990-20-990 split for Floor Floor)
    const floorDoorMin = 990;
    const floorDoorMax = 1010;
    const isAtNorthDoor = nextLevel === 'Floor' && clampedY >= dims.height && clampedX >= floorDoorMin && clampedX <= floorDoorMax;
    const isAtSouthDoor = nextLevel === 'Floor' && clampedY <= 0 && clampedX >= floorDoorMin && clampedX <= floorDoorMax;

    if (isAtNorthDoor || isAtSouthDoor || isAtWestDoorNW || isAtWestFloorArchwayMid || isAtWestSkyArchway || isAtEastSkyArchwayNorth || isAtEastSkyArchwaySouth) {
      // Allow passage through valid transitions
      isBlocked = false;
    } else {
      isBlocked = true;
      if (wallDesc === "") {
        if (nextY > dims.height) {
          if (nextLevel === 'Floor' && clampedX >= floorDoorMin && clampedX <= floorDoorMax) {
            wallDesc = "The massive high blue doors are closed shut.";
          } else {
            wallDesc = nextLevel === 'Sky' ? "You have reached the segment of the North wall on the Sky Foyer. A massive grand window stretches from floor to ceiling, acting as a transparent barrier to the outside." : `You have reached one of the 990-foot segments of the North wall. ${FOYER_DESCRIPTIONS.NORTH_WINDOWS}`;
          }
        } else if (nextY < 0) {
          if (nextLevel === 'Floor' && clampedX >= floorDoorMin && clampedX <= floorDoorMax) {
            wallDesc = "The massive high blue doors at the South end are closed shut.";
          } else {
            wallDesc = nextLevel === 'Sky' ? "You have reached the segment of the South wall on the Sky Foyer. A massive grand window stretches from floor to ceiling here." : `You have reached one of the 990-foot segments of the South wall. ${FOYER_DESCRIPTIONS.SOUTH_WINDOWS}`;
          }
        } else if (nextX <= 0) {
          if (level === 'Sky') {
            if (clampedY < 1320) {
              wallDesc = "A solid 1320-foot wall borders the West perimeter walkway of the Sky Foyer here.";
            } else if (clampedY > 1340) {
              wallDesc = "A solid 660-foot wall borders the West perimeter walkway of the Sky Foyer here.";
            } else {
              wallDesc = "You have reached the West wall near the archway to the playground's perimeter walkway.";
            }
          } else {
            // Check if we are in the Tarcist zone (Sky Ramp Floor end)
            const inSkyRampZone = clampedY >= 1320 && clampedY <= 2000;
            if (inSkyRampZone) {
               // The wall is open here for the Tarcist teleportation/ramp
               return { isBlocked: false, wallDesc: "", nextLevel, isRampStep: true, isDescending: direction === 'South', msg };
            }
            
            if (clampedY < 1980) {
              wallDesc = "A solid 1980-foot wall borders the West side of the Floor Foyer.";
            } else {
              wallDesc = "You have reached the West wall.";
            }
          }
        } else if (nextX >= dims.width) {
          wallDesc = "An East Wall is 2000 feet long here at the edge of the foyer.";
        } else if (nextY >= dims.height) {
           // Corner case where y=2000 exactly but x is mid-wall
           wallDesc = `You have reached the North wall. ${FOYER_DESCRIPTIONS.NORTH_WINDOWS}`;
        } else if (nextY <= 0) {
           wallDesc = `You have reached the South wall. ${FOYER_DESCRIPTIONS.SOUTH_WINDOWS}`;
        }
      }
    }
  }

  return { isBlocked, wallDesc, nextLevel, isRampStep, isDescending, msg };
};

// ============================================================================
// Flattened Module: Windows/WindowRenderer.tsx
// ============================================================================

export function drawWindowViews(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number, cstDate: Date) {
  const day = cstDate.getDay(); // 0=Sun, 1=Mon, ...
  const hour = cstDate.getHours();
  const min = cstDate.getMinutes();
  const timeVal = hour + min / 60;

  // West Windows
  if (state.direction === 'West') {
    // Draw 3-floor house in distance
    ctx.fillStyle = "#8b4513";
    ctx.fillRect(width * 0.1, height * 0.2, 100, 150);
    
    // Events
    // White rabbit tea (Tue 15:00-16:30)
    if (day === 2 && timeVal >= 15 && timeVal <= 16.5) {
      ctx.fillStyle = "#ffffff";
      ctx.fillText("🐇☕", width * 0.15, height * 0.3);
    }
    // Opossum recycling (Fri 17:00)
    if (day === 5 && hour === 17) {
      ctx.fillText("🐀♻️", width * 0.15, height * 0.4);
    }
    // Pink fox cleaning (Daily 07:00)
    if (hour === 7) {
      ctx.fillText("🦊🧹", width * 0.15, height * 0.5);
    }
    // Yellow upright poodle (Mon borrow, Fri return)
    if (day === 1 || day === 5) {
      ctx.fillText("🐩📚", width * 0.2, height * 0.35);
    }
  }

  // East Windows
  if (state.direction === 'East') {
    // Rastafarian Girl on Fox (Fri 14:00)
    if (day === 5 && hour === 14) {
      ctx.fillText("👧🦊", width * 0.8, height * 0.4);
    }
    // Gray jack opossum trash (Daily 10:00)
    if (hour === 10) {
      ctx.fillText("🐀🗑️", width * 0.8, height * 0.5);
    }
  }
}

// ============================================================================
// Flattened Module: index.tsx
// ============================================================================

export const FOYER_CONFIG = {
  id: 'foyer',
  name: 'Foyer',
  description: 'The grand entrance hall of Rasta-Manor.',
};
