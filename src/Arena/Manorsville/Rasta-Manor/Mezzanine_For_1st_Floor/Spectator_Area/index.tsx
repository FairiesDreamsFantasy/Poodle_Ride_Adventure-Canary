/**
 * Rasta-Manor (Mezzanine_For_1st_Floor): Spectator_Area
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { Direction } from "../../../../../System/Engine/Core/Types";
import { TransitionResult } from "../../../../../System/Engine/Transitions";

// ============================================================================
// Flattened Module: SpectatorAreaConstants.ts
// ============================================================================

/**
 * SpectatorAreaConstants.ts
 * Constants for the Narrow Dressage Gym Spectator Area (Upper Mezzanine).
 */

export const SPECTATOR_WIDTH = 1000;

export const SPECTATOR_HEIGHT = 2000;

export const WALKWAY_WIDTH = 20;

export const BENCH_WIDTH = 10;

// Doors / Transitions
// South: Archway to Southwest Mezzanine Stairway & Ramps
export const TO_MEZZANINE_X_MIN = 494;

export const TO_MEZZANINE_X_MAX = 506;

export const TO_MEZZANINE_Y = 1;

// North: Archway to West Communal Space Mezzanine
export const TO_WEST_COMMUNAL_X_MIN = 485;

export const TO_WEST_COMMUNAL_X_MAX = 499;

export const TO_WEST_COMMUNAL_Y = 2000;

export const SPECTATOR_DESCRIPTIONS = {
  START: "You are on the spectator level of the Narrow Dressage Gym, 25 feet above the main floor. A 20-foot wide glass-floored perimeter walkway provides a breathtaking view of the arena below.",
  BENCHES: "Long blue and black ergonomic benches with integrated food tables and rounded safety corners are arranged along the walkway for maximum comfort.",
  BARRIER: "A 10-foot high climb-resistant barred fence ensures safety while allowing an unobstructed view of the dressage activities below.",
};

// ============================================================================
// Flattened Module: SpectatorAreaRenderer.tsx
// ============================================================================

export function drawSpectatorArea(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const viewScale = Math.min(width / SPECTATOR_WIDTH, height / SPECTATOR_HEIGHT) * 0.95;
  const offsetX = (width - SPECTATOR_WIDTH * viewScale) / 2;
  const offsetY = (height - SPECTATOR_HEIGHT * viewScale) / 2;

  // Background - The "void" or "arena below"
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(offsetX, offsetY, SPECTATOR_WIDTH * viewScale, SPECTATOR_HEIGHT * viewScale);

  // Draw the glass-floored perimeter walkway
  ctx.strokeStyle = 'rgba(200, 230, 255, 0.4)';
  ctx.lineWidth = 2;
  
  // Outer walkway area
  ctx.fillStyle = 'rgba(100, 150, 200, 0.15)'; // Glassy tint
  
  // North Walkway
  ctx.fillRect(offsetX, offsetY, SPECTATOR_WIDTH * viewScale, WALKWAY_WIDTH * viewScale);
  // South Walkway
  ctx.fillRect(offsetX, offsetY + (SPECTATOR_HEIGHT - WALKWAY_WIDTH) * viewScale, SPECTATOR_WIDTH * viewScale, WALKWAY_WIDTH * viewScale);
  // West Walkway
  ctx.fillRect(offsetX, offsetY, WALKWAY_WIDTH * viewScale, SPECTATOR_HEIGHT * viewScale);
  // East Walkway
  ctx.fillRect(offsetX + (SPECTATOR_WIDTH - WALKWAY_WIDTH) * viewScale, offsetY, WALKWAY_WIDTH * viewScale, SPECTATOR_HEIGHT * viewScale);

  // Grid lines on glass
  ctx.beginPath();
  for (let x = 0; x <= SPECTATOR_WIDTH; x += 50) {
    if (x <= WALKWAY_WIDTH || x >= SPECTATOR_WIDTH - WALKWAY_WIDTH) {
       ctx.moveTo(offsetX + x * viewScale, offsetY);
       ctx.lineTo(offsetX + x * viewScale, offsetY + SPECTATOR_HEIGHT * viewScale);
    } else {
       // Only North and South parts
       ctx.moveTo(offsetX + x * viewScale, offsetY);
       ctx.lineTo(offsetX + x * viewScale, offsetY + WALKWAY_WIDTH * viewScale);
       ctx.moveTo(offsetX + x * viewScale, offsetY + (SPECTATOR_HEIGHT - WALKWAY_WIDTH) * viewScale);
       ctx.lineTo(offsetX + x * viewScale, offsetY + SPECTATOR_HEIGHT * viewScale);
    }
  }
  for (let y = 0; y <= SPECTATOR_HEIGHT; y += 50) {
    if (y <= WALKWAY_WIDTH || y >= SPECTATOR_HEIGHT - WALKWAY_WIDTH) {
       ctx.moveTo(offsetX, offsetY + y * viewScale);
       ctx.lineTo(offsetX + SPECTATOR_WIDTH * viewScale, offsetY + y * viewScale);
    } else {
       // Only West and East parts
       ctx.moveTo(offsetX, offsetY + y * viewScale);
       ctx.lineTo(offsetX + WALKWAY_WIDTH * viewScale, offsetY + y * viewScale);
       ctx.moveTo(offsetX + (SPECTATOR_WIDTH - WALKWAY_WIDTH) * viewScale, offsetY + y * viewScale);
       ctx.lineTo(offsetX + SPECTATOR_WIDTH * viewScale, offsetY + y * viewScale);
    }
  }
  ctx.stroke();

  // Benches (10 feet wide along outer edge)
  ctx.fillStyle = '#1e3a5f'; // Deep Blue
  // North Bench
  ctx.fillRect(offsetX + 5 * viewScale, offsetY + 2 * viewScale, (SPECTATOR_WIDTH - 10) * viewScale, BENCH_WIDTH * viewScale);
  // South Bench
  ctx.fillRect(offsetX + 5 * viewScale, offsetY + (SPECTATOR_HEIGHT - BENCH_WIDTH - 2) * viewScale, (SPECTATOR_WIDTH - 10) * viewScale, BENCH_WIDTH * viewScale);

  // Barrier (Fencing)
  ctx.strokeStyle = '#c0c0c0';
  ctx.lineWidth = 3;
  // Inner perimeter line (The Safety Barrier)
  ctx.strokeRect(
    offsetX + WALKWAY_WIDTH * viewScale,
    offsetY + WALKWAY_WIDTH * viewScale,
    (SPECTATOR_WIDTH - 2 * WALKWAY_WIDTH) * viewScale,
    (SPECTATOR_HEIGHT - 2 * WALKWAY_WIDTH) * viewScale
  );

  // Player Marker
  const playerX = offsetX + state.gridX * viewScale;
  const playerY = offsetY + (SPECTATOR_HEIGHT - state.gridY) * viewScale;

  ctx.fillStyle = '#ffcc00';
  ctx.beginPath();
  ctx.arc(playerX, playerY, 8 * viewScale, 0, Math.PI * 2);
  ctx.fill();
  
  // Area Name
  ctx.fillStyle = 'white';
  ctx.font = `${24 * viewScale}px "Inter"`;
  ctx.textAlign = 'center';
  ctx.fillText("SPECTATOR PERIMETER WALKWAY", width / 2, offsetY + 60 * viewScale);
}

// ============================================================================
// Flattened Module: SpectatorAreaTransitions.ts
// ============================================================================

export const handleSpectatorAreaTransitions = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  direction: Direction,
  doorwayStep: number,
  state: GameState
): TransitionResult | null => {
  let nextArea = state.area;
  let nextLevel = level;
  let nextX_out = nextX;
  let nextY_out = nextY;
  let msg = "";
  let isBlocked = false;
  let wallDesc = "";
  let handled = false;

  // Boundary check
  if (nextX < 0 || nextX > SPECTATOR_WIDTH || nextY < 0 || nextY > SPECTATOR_HEIGHT) {
    // South Archway to Mezzanine
    if (nextY <= 0 && nextX >= TO_MEZZANINE_X_MIN && nextX <= TO_MEZZANINE_X_MAX && direction === 'South') {
      msg = "You exit to the Southwest Mezzanine stairway.";
      nextArea = 'SouthwestMezzanineStairwayAndRamps' as any;
      nextX_out = 10; // Mapping back to Mezzanine's West wall arch
      nextY_out = 500;
      handled = true;
    }
    // North Archway to West Communal Space Mezzanine
    else if (nextY >= SPECTATOR_HEIGHT && nextX >= TO_WEST_COMMUNAL_X_MIN && nextX <= TO_WEST_COMMUNAL_X_MAX && direction === 'North') {
      msg = "You enter the West Communal Space mezzanine.";
      nextArea = 'WestCommunalSpace' as any;
      nextX_out = nextX;
      nextY_out = 10;
      handled = true;
    } else {
      isBlocked = true;
      wallDesc = "The wall is sturdy brick with a smooth gaze.";
      handled = true;
    }
  }

  // Inner Barrier Collision
  const isInPerimeter = nextX <= WALKWAY_WIDTH || nextX >= SPECTATOR_WIDTH - WALKWAY_WIDTH || nextY <= WALKWAY_WIDTH || nextY >= SPECTATOR_HEIGHT - WALKWAY_WIDTH;
  if (!isInPerimeter && !handled) {
    isBlocked = true;
    wallDesc = "Collision with the climb-resistant barred fence separating you from the main arena floor.";
    handled = true;
  }

  // Bench Collision
  if (isInPerimeter && !handled) {
    const isAtSouthGap = nextX >= TO_MEZZANINE_X_MIN && nextX <= TO_MEZZANINE_X_MAX && nextY <= WALKWAY_WIDTH;
    const isAtNorthGap = nextX >= TO_WEST_COMMUNAL_X_MIN && nextX <= TO_WEST_COMMUNAL_X_MAX && nextY >= SPECTATOR_HEIGHT - WALKWAY_WIDTH;
    
    const onBench = (nextX <= BENCH_WIDTH || nextX >= SPECTATOR_WIDTH - BENCH_WIDTH || nextY <= BENCH_WIDTH || nextY >= SPECTATOR_HEIGHT - BENCH_WIDTH);
    
    if (onBench && !isAtSouthGap && !isAtNorthGap) {
      isBlocked = true;
      wallDesc = "You bump into a long blue and black spectator bench with an integrated food table.";
      handled = true;
    }
  }

  if (!handled && !isBlocked) return null;

  return {
    nextArea,
    nextX: nextX_out,
    nextY: nextY_out,
    nextLevel,
    nextDoorwayStep: 0,
    msg,
    isBlocked,
    shouldBark: false,
    barkMsg: "",
    barkCount: 0,
    isRampStep: false,
    isDescending: false
  };
}
