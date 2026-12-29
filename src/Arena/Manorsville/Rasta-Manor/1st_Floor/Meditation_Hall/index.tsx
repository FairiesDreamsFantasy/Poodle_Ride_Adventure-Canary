/**
 * Rasta-Manor (1st_Floor): Meditation_Hall
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/Engine/Core/Types";
import { Direction } from "../../../../../types";
import { GRID_SIZE } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { AREA_DIMENSIONS } from "../../../../../System/Engine/Core/Constants";
import { MEDITATION_HALL_DESCRIPTIONS } from "../../../../../Description_List/M/MeditationHall";
import { renderRainbowSlidingDoors } from "../../../../../System/Building_Blocks/Doors/Crafted/Rainbow_Sliding_Doors";
import { renderSimulatedGardenDoors } from "../../../../../System/Building_Blocks/Doors/Crafted/Simulated_Garden_Sliding_Doors";

// ============================================================================
// Flattened Module: Animal_Ride_Meditation_Room/AnimalRideRenderer.tsx
// ============================================================================

export function drawAnimalRideMeditationRoom(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  // Floor
  ctx.fillStyle = "#e6e6fa"; // Lavender floor
  ctx.fillRect(0, horizon, width, height - horizon);

  // Rug at center
  ctx.fillStyle = "#ff69b4"; // Hot pink rug
  ctx.beginPath();
  ctx.ellipse(width/2, horizon + (height-horizon)/2, width*0.3, (height-horizon)*0.3, 0, 0, Math.PI*2);
  ctx.fill();

  // Natural light from roof (Sun rays)
  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = "#ffffcc";
  ctx.beginPath();
  ctx.moveTo(width * 0.2, 0);
  ctx.lineTo(width * 0.8, 0);
  ctx.lineTo(width * 0.9, height);
  ctx.lineTo(width * 0.1, height);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Toy Animals along the wall
  const animals = [
    { type: 'Rabbit', colors: ['white', 'red', 'pink', 'blue', 'yellow'] },
    { type: 'Cat', colors: ['white', 'orange', 'red', 'pink', 'yellow-orange'] },
    { type: 'Poodle', colors: ['white', 'pink', 'red-orange', 'green', 'yellow', 'orange', 'magenta', 'violet'] },
    { type: 'Mouse', colors: ['white'] }
  ];

  // Draw some placeholder toy animals
  ctx.save();
  animals.forEach((animal, i) => {
    const x = 50 + i * 150;
    const y = horizon + 50;
    ctx.fillStyle = animal.colors[0];
    ctx.fillRect(x, y, 40, 40);
    ctx.fillStyle = "#000";
    ctx.font = "10px Arial";
    ctx.fillText(animal.type, x, y - 5);
  });
  ctx.restore();

  // Tea party tables
  ctx.fillStyle = "#8b4513";
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(width * 0.7, horizon + 100 + i * 100, 60, 40);
  }

  // Plants
  ctx.fillStyle = "#228b22";
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(50 + i * 100, height - 50, 20, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/MeditationHallCollision.ts
// ============================================================================

export function handleMeditationHallCollision(
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  hasAnnouncedLanding: boolean,
  hasAnnouncedSkyLanding: boolean,
  isDoorOpen: boolean
): { isBlocked: boolean; wallDesc: string; msg: string; nextArea?: GameState['area']; nextX_out?: number; nextY_out?: number; nextDirection?: Direction; setAnnouncedLanding?: boolean; setAnnouncedSkyLanding?: boolean } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";
  let nextArea: GameState['area'] | undefined;
  let nextX_out: number | undefined;
  let nextY_out: number | undefined;
  let nextDirection: Direction | undefined;
  let setAnnouncedLanding = false;
  let setAnnouncedSkyLanding = false;

  const width = AREA_DIMENSIONS.MeditationHall.width;
  const height = AREA_DIMENSIONS.MeditationHall.height;

  // Boundaries - Clamp to actual grid limits
  const clampedX = Math.max(0, Math.min(width, nextX));
  const clampedY = Math.max(0, Math.min(height, nextY));

  // Door/Archway segments (990-1010)
  const isAtNorthDoor = clampedX >= 990 && clampedX <= 1010;
  const isAtSouthDoor = clampedX >= 990 && clampedX <= 1010;

  // West Wall
  if (clampedX < 0.1) {
    // West Archway to Library (y1-21)
    if (clampedY >= 1 && clampedY <= 21) {
      isBlocked = false;
    } else {
      isBlocked = true;
      wallDesc = "The West wall here is made of solid, calming wood. To the right of the archway at the south end, a 12-inch embossed gold label on a blue background reads 'Meditation Hall's Library'. Below it is an embossed orange book with white pages and green paragraph lines. A detailed picture shows a person riding a large white mouse with a pink bow tie among blue flowers and a tea party under a golden sun.";
    }
  } 
  // East Wall
  else if (clampedX > width - 0.1) {
    isBlocked = true;
    wallDesc = MEDITATION_HALL_DESCRIPTIONS.EAST_WALL;
  }
  // North Wall
  else if (clampedY > height - 0.1) {
    if (isAtNorthDoor) {
      if (!isDoorOpen) {
        isBlocked = true;
        wallDesc = "The 20-foot wide sliding door to the Simulated Garden Area is currently closed. It is made of steel and brass with beautiful Japanese and Ethiopian themed windows.";
      } else {
        isBlocked = false;
      }
    } else {
      isBlocked = true;
      wallDesc = "The North wall features 990-foot segments of solid wood on either side of the 20-foot wide door.";
    }
  } 
  // South Wall
  else if (clampedY < 0.1) {
    if (isAtSouthDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      wallDesc = "The South wall features 990-foot segments of solid wood on either side of the 20-foot wide door.";
    }
  }

  // Southwest 20x20 Landing Square (Floor Level - North end of ramp)
  const isLandingSquareFloor = level === 'Floor' && clampedX <= 20 && clampedY >= 180 && clampedY <= 200;
  if (isLandingSquareFloor && !hasAnnouncedLanding) {
    msg = MEDITATION_HALL_DESCRIPTIONS.SKY_RAMP_LANDING;
    setAnnouncedLanding = true;
  }

  // Southwest 20x20 Landing Square (Sky Level - South end of ramp)
  const isLandingSquareSky = level === 'Sky' && clampedX <= 20 && clampedY <= 140;
  if (isLandingSquareSky && !hasAnnouncedSkyLanding) {
    msg = MEDITATION_HALL_DESCRIPTIONS.SKY_LANDING;
    setAnnouncedSkyLanding = true;
  }

  // Sky Level Perimeter Walkway (50 feet wide)
  if (level === 'Sky') {
    const perimeterWidth = 50;
    const inPerimeter = clampedX <= perimeterWidth || clampedX >= width - perimeterWidth || clampedY <= perimeterWidth || clampedY >= height - perimeterWidth;
    
    if (!inPerimeter) {
      isBlocked = true;
      wallDesc = MEDITATION_HALL_DESCRIPTIONS.BARRIER;
    }
  }

  // Ramp Barrier (x20, y141 to x20, y179)
  // This barrier prevents falling off the side of the ramp
  if (level === 'Floor' || level === 'Sky') {
    if (clampedX > 20 && clampedX < 25 && clampedY > 140 && clampedY < 180) {
      isBlocked = true;
      wallDesc = "A safety barrier prevents you from falling off the side of the Sky Ramp.";
    }
  }

  return { isBlocked, wallDesc, msg, nextArea, nextX_out, nextY_out, nextDirection, setAnnouncedLanding, setAnnouncedSkyLanding };
}

// ============================================================================
// Flattened Module: MeditationHallRenderer.tsx
// ============================================================================

const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export function drawMeditationHall(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  // Japanese theme floor (Tatami mats)
  ctx.fillStyle = "#D2B48C"; // Tan/Tatami color
  ctx.fillRect(0, horizon, width, height - horizon);

  // Draw tatami mat lines
  ctx.save();
  ctx.strokeStyle = "#8B4513";
  ctx.lineWidth = 1;
  for (let i = 0; i < width; i += 200) {
    ctx.beginPath();
    ctx.moveTo(i, horizon);
    ctx.lineTo(i, height);
    ctx.stroke();
  }
  for (let j = horizon; j < height; j += 100) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(width, j);
    ctx.stroke();
  }
  ctx.restore();

  // Walls (Consistent 45-foot ceiling height)
  ctx.fillStyle = "#F5F5DC"; // Beige walls
  ctx.fillRect(0, 0, width, horizon);

  // Rainbow Stripes on Walls (Consistency with Foyer)
  ctx.save();
  ctx.globalAlpha = isNight ? 0.2 : (isEvening ? 0.5 : 0.8);
  const stripeLimit = state.pixelRatio < 1 ? 3 : RAINBOW_COLORS.length;
  const stripeWidth = (width * 0.1) / stripeLimit;
  for (let i = 0; i < stripeLimit; i++) {
    const color = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
    // Left Wall
    ctx.fillStyle = color;
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    // Right Wall
    ctx.fillStyle = color;
    ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth, height);
  }
  ctx.restore();

  // Perimeter Walkway (Upper level feel)
  ctx.save();
  ctx.fillStyle = "rgba(255, 204, 224, 0.4)"; // Soft pink walkway
  const walkwayWidth = width * 0.1;
  ctx.fillRect(0, horizon - 50, width, 50); // North walkway
  ctx.fillRect(0, horizon - 50, walkwayWidth, height - horizon + 50); // West walkway
  ctx.fillRect(width - walkwayWidth, horizon - 50, walkwayWidth, height - horizon + 50); // East walkway
  ctx.restore();

  // Southwest Corner Ramp (Meditation Hall's Sky Ramp)
  if (state.gridX <= 200 && state.gridY <= 200) {
    ctx.save();
    const rampX = width * 0.05;
    const rampY = horizon - 100;
    const rampW = width * 0.2;
    const rampH = 200;
    
    ctx.fillStyle = "#0000ff"; // Blue ramp
    ctx.fillRect(rampX, rampY, rampW, rampH);
    
    // Railing
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(rampX, rampY);
    ctx.lineTo(rampX + rampW, rampY + 30);
    ctx.stroke();
    ctx.restore();
  }

  // North Doorway (to Simulated Garden Area - 20ft sliding format with Ethiopian & Japanese windows)
  if (state.direction === 'North') {
    const dist = Math.abs(state.gridY - 1000);
    const scale = 400 / (dist + 50);
    const doorW = 20 * scale * 10; // Scaled 20-foot wide sliding door
    const doorH = 150 * scale; 
    const doorX = width / 2 - doorW / 2;
    const doorY = horizon - doorH;

    // Draw the 990-foot wood segments flanking the 20-foot door
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(0, horizon - 200 * scale, doorX, 200 * scale);
    ctx.fillRect(doorX + doorW, horizon - 200 * scale, width - (doorX + doorW), 200 * scale);

    // State-based progress (Resolving Pseudoscience)
    const proximityOpen = state.simulatedGardenDoorProgress;
    renderSimulatedGardenDoors(ctx, {
      x: doorX,
      y: doorY,
      width: doorW,
      height: doorH,
      openProgress: proximityOpen,
    });
  }

  // South Wall (Grand Windows & 20-foot Rainbow Sliding Glass Doors to Garden/Back Porch)
  if (state.direction === 'South') {
    const dist = state.gridY;
    const scale = 400 / (dist + 50);
    
    // Original Windows (Consistency)
    const winW = 150 * scale;
    const winH = 100 * scale;
    const winY = horizon - 250 * scale;
    
    // 20-foot door format (each panel 10ft) flanked by 990-foot solid wood wall segments
    const doorW = 20 * scale * 10;
    const doorX = width / 2 - doorW / 2;
    const doorH = 150 * scale;
    const doorY = horizon - doorH;

    // 990-foot solid wood wall segments flanking the central 20-foot doorway
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(0, horizon - 200 * scale, doorX, 200 * scale);
    ctx.fillRect(doorX + doorW, horizon - 200 * scale, width - (doorX + doorW), 200 * scale);

    for (let i = -2; i <= 2; i++) {
      if (i === 0) continue; // Skip center for door
      const winX = width / 2 + i * 200 * scale - winW / 2;
      ctx.fillStyle = "rgba(173, 216, 230, 0.6)";
      ctx.fillRect(winX, winY, winW, winH);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(winX, winY, winW, winH);
    }

    // State-based progress (Resolving Pseudoscience)
    const proximityOpen = state.rainbowSlidingDoorProgress;
    renderRainbowSlidingDoors(ctx, {
      x: doorX,
      y: doorY,
      width: doorW,
      height: doorH,
      openProgress: proximityOpen,
      frameColor: '#ff00ff',
      alpha: 0.6,
    });
  }
}
