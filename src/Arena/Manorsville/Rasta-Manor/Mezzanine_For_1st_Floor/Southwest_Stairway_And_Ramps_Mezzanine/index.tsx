/**
 * Rasta-Manor (Mezzanine_For_1st_Floor): Southwest_Stairway_And_Ramps_Mezzanine
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { Direction } from "../../../../../System/Engine/Core/Types";
import { TransitionResult } from "../../../../../System/Engine/Transitions";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Southwest Stairway and Ramps Mezzanine 2-D Animations
 */
export const SouthwestStairwayAndRampsMezzanine2D = { name: 'Southwest Stairway and Ramps Mezzanine 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Southwest Stairway and Ramps Mezzanine 3-D Animations
 */
export const SouthwestStairwayAndRampsMezzanine3D = { name: 'Southwest Stairway and Ramps Mezzanine 3-D' };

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
 * Southwest Stairway and Ramps Mezzanine Color Palette
 */
export const SouthwestStairwayAndRampsMezzanineColorPalette = { name: 'Southwest Stairway and Ramps Mezzanine Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Southwest Stairway and Ramps Mezzanine Geometry Animations
 */
export const SouthwestStairwayAndRampsMezzanineGeometry = { name: 'Southwest Stairway and Ramps Mezzanine Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Southwest Stairway and Ramps Mezzanine Pixelation Animations
 */
export const SouthwestStairwayAndRampsMezzaninePixelations = { name: 'Southwest Stairway and Ramps Mezzanine Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Southwest Stairway and Ramps Mezzanine Polygon Animations
 */
export const SouthwestStairwayAndRampsMezzaninePolygons = { name: 'Southwest Stairway and Ramps Mezzanine Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const SouthwestStairwayAndRampsMezzanineAnimations = {
  name: 'Southwest Stairway and Ramps Mezzanine Animations',
};

// ============================================================================
// Flattened Module: MezzanineConstants.ts
// ============================================================================

/**
 * MezzanineConstants.ts
 * Constants for the Southwest Stairway And Ramps Mezzanine Level For 1st Floor.
 */

export const MEZZANINE_WIDTH = 1000;

export const MEZZANINE_HEIGHT = 1000;

// Elevator (NE Corner)
export const ELEVATOR_X_MIN = 980;

export const ELEVATOR_Y_MIN = 980;

// Windows
// West: overlooks side of manor
// South: overlooks Back Porch
// East: overlooks meditation hall library

// Archway to spectator area of narrow dressage gym
// West wall at 495 to 505 feet
export const GYM_DOOR_MIN_Y = 495;

export const GYM_DOOR_MAX_Y = 505;

// Ramps
// No barrier at 220 feet from west wall (a 30 feet long barrier from the north wall)
export const RAMP_BARRIER_X = 220;

export const RAMP_BARRIER_MAX_Y = 30;

// ============================================================================
// Flattened Module: MezzanineCollision.ts
// ============================================================================

export function handleMezzanineCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number
): { isBlocked: boolean; wallDesc: string; msg?: string } {
  // Area boundaries
  if (nextX < 0 || nextX > MEZZANINE_WIDTH || nextY < 0 || nextY > MEZZANINE_HEIGHT) {
    return { isBlocked: true, wallDesc: "The wall of the stairway and ramps mezzanine level." };
  }

  // Elevator Shaft (NE Corner)
  const inShaft = nextX >= ELEVATOR_X_MIN && nextY >= ELEVATOR_Y_MIN;
  const wasInShaft = gridX >= ELEVATOR_X_MIN && gridY >= ELEVATOR_Y_MIN;
  // If moving into the shaft and doesn't own transition (simplified here, but usually handled by global)
  if (inShaft && !wasInShaft) {
      // Logic for closed elevator handled globally or here
  }

  // Barrier at 220 feet from west wall (North wall area)
  // "a 30 feet long barrier from the north wall"
  if (Math.abs(nextX - 220) < 5 && nextY >= 970) {
      return { isBlocked: true, wallDesc: "A sturdy brass railing." };
  }

  return { isBlocked: false, wallDesc: "" };
}

// ============================================================================
// Flattened Module: MezzanineRenderer.tsx
// ============================================================================

export function drawMezzanineStairwayAndRamps(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  ctx.save();

  // Floor: Red tile carpet with pink micro dots (matching lobby/ramp theme)
  ctx.fillStyle = "#8B0000"; // Deep Red
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Pink dots on floor
  ctx.fillStyle = "#FFD1DC";
  for (let i = 0; i < 50; i++) {
     const seed = Math.sin(i * 123.45) * 1000;
     const dotX = (seed % 1) * width;
     const dotY = horizon + ((seed * 2) % 1) * (height - horizon);
     ctx.beginPath();
     ctx.arc(dotX, dotY, 1, 0, Math.PI * 2);
     ctx.fill();
  }

  // Walls
  ctx.fillStyle = isNight ? '#111111' : '#f0f0f0';
  ctx.fillRect(0, 0, width, horizon);

  // Ceiling Lights: Pink
  const lightX = [0.2, 0.5, 0.8];
  lightX.forEach(lx => {
    const lxPos = lx * width;
    const lyPos = horizon * 0.2;
    const grad = ctx.createRadialGradient(lxPos, lyPos, 0, lxPos, lyPos, 60);
    grad.addColorStop(0, "rgba(255, 192, 203, 0.8)"); // Pink
    grad.addColorStop(1, "rgba(255, 192, 203, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(lxPos, lyPos, 60, 0, Math.PI * 2);
    ctx.fill();
  });

  // West Wall (Window overlooking side of manor & Gym Door)
  if (state.direction === 'West') {
    // Window
    ctx.fillStyle = "rgba(135, 206, 235, 0.3)"; // Sky Blue window
    ctx.fillRect(width * 0.2, horizon * 0.2, width * 0.6, horizon * 0.5);
    ctx.strokeStyle = "#silver";
    ctx.lineWidth = 4;
    ctx.strokeRect(width * 0.2, horizon * 0.2, width * 0.6, horizon * 0.5);
    
    // Gym Door (at 495-505)
    const doorScale = 1.2;
    const doorW = 100 * doorScale;
    const doorH = 200 * doorScale;
    ctx.fillStyle = "#333";
    ctx.fillRect(width / 2 - doorW / 2, horizon - doorH, doorW, doorH);
  }

  // South Wall (Window overlooking Back Porch)
  if (state.direction === 'South') {
    ctx.fillStyle = "rgba(200, 200, 255, 0.4)";
    ctx.fillRect(width * 0.1, horizon * 0.1, width * 0.8, horizon * 0.6);
    ctx.strokeStyle = "#aaa";
    ctx.strokeRect(width * 0.1, horizon * 0.1, width * 0.8, horizon * 0.6);
  }

  // East Wall (Window overlooking meditation hall library)
  if (state.direction === 'East') {
      ctx.save();
      const scale = 300 / (Math.abs(state.gridX - 1000) + 50);
      const windowW = 600 * scale;
      const windowH = 400 * scale;
      ctx.fillStyle = "rgba(100, 255, 100, 0.1)"; // Garden view hinted
      ctx.fillRect(width / 2 - windowW / 2, horizon - windowH, windowW, windowH);
      ctx.restore();
  }

  // North Wall (Elevator NE and Ramps)
  if (state.direction === 'North') {
      const dist = Math.abs(state.gridY - 1000);
      const scale = 400 / (dist + 50);

      // Elevator at Northeast (large X)
      if (state.gridX >= 700) {
          const elevatorX = (width / 2) + (state.gridX - 990) * scale;
          const elevatorW = 50 * scale;
          const elevatorH = 150 * scale;
          ctx.fillStyle = "#c0c0c0";
          ctx.fillRect(elevatorX - elevatorW / 2, horizon - elevatorH, elevatorW, elevatorH);
      }

      // Ramps visuals (West and Central)
      if (state.gridX <= 300) {
          const enclosureX = (width / 2) - (state.gridX - 110) * scale;
          const enclosureW = 220 * scale;
          const enclosureH = 200 * scale;
          
          ctx.save();
          // Background
          ctx.fillStyle = "#404040";
          ctx.fillRect(enclosureX, horizon - enclosureH, enclosureW, enclosureH);

          // West Wing (1-110)
          const wwX = enclosureX;
          // Ramp 1 (2nd Floor): X 1-55
          ctx.fillStyle = "#4682B4"; // Steel Blue for 2nd Floor
          ctx.fillRect(wwX + 2*scale, horizon - 50*scale, 53*scale, 45*scale);
          // Ramp 2 (1st Floor): X 56-110
          ctx.fillStyle = "#8B0000"; // Deep Red for 1st Floor
          ctx.fillRect(wwX + 56*scale, horizon - 50*scale, 53*scale, 45*scale);

          // East Wing (111-220)
          const ewX = enclosureX + 111 * scale;
          // Ramp 1 (1st Floor): X 166-220
          ctx.fillStyle = "#8B0000"; 
          ctx.fillRect(enclosureX + 166*scale, horizon - 50*scale, 53*scale, 45*scale);
          // Ramp 2 (2nd Floor): X 111-165
          ctx.fillStyle = "#4682B4";
          ctx.fillRect(enclosureX + 111*scale, horizon - 50*scale, 53*scale, 45*scale);

          // Brass Railing Barrier (X=220, 30ft long from North wall Y=1000 to Y=970)
          // In this perspective,North is ahead.
          // Y=970 to Y=1000 is depth into the screen.
          ctx.strokeStyle = "#DAA520"; // Goldenrod for brass
          ctx.lineWidth = 4 * scale;
          ctx.beginPath();
          ctx.moveTo(enclosureX + 220*scale, horizon);
          ctx.lineTo(enclosureX + 220*scale, horizon - 150*scale);
          ctx.stroke();

          ctx.restore();
      }
  }

  // Tarsis Warp Animation
  if (state.isRampStep) {
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate(Math.PI / 4); // 45 degrees
    ctx.translate(-width / 2, -height / 2);
    
    ctx.fillStyle = "rgba(255, 192, 203, 0.3)";
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = "#FFC0CB";
    for(let i=0; i<30; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// Flattened Module: MezzanineTransitions.ts
// ============================================================================

export const handleMezzanineTransitions = (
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
  let shouldBark = false;
  let barkMsg = "";
  let nextDoorwayStep = 0;
  let isRampStep = false;
  let isDescending = false;
  let handled = false;

  // --- Tarsis Effects / Ramps (Northwest Corner Ramp System: X 1-220, Y 950-1000) ---
  if (!handled && nextY >= 950 && nextX <= 220) {
      const isEnteringRamp = gridY < 950 || gridX > 220;
      if (isEnteringRamp) {
          // West Wing (1-110)
          if (nextX <= 110) {
              if (nextX <= 55) {
                  // Ramp 1: 2nd Floor
                  msg = state.hasAnnouncedLobbyRampRide ? "" : "You ride up the Westernmost ramp of the West Wing to the Rasta-Manor Second Floor.";
                  nextArea = 'RastaManor2ndFloor' as any;
                  nextLevel = 'Sky'; // Second Floor is also Sky level in this building scale
                  nextX_out = nextX;
                  nextY_out = 945;
                  handled = true;
              } else {
                  // Ramp 2: 1st Floor (Lobby)
                  msg = state.hasAnnouncedLobbyRampRide ? "" : "You ride down the Eastern ramp of the West Wing back to the Lobby Level.";
                  nextArea = 'LobbyStairwayAndRamps' as any;
                  nextLevel = 'Floor';
                  nextX_out = nextX;
                  nextY_out = 945;
                  isDescending = true;
                  handled = true;
              }
          } 
          // East Wing (111-220)
          else {
              if (nextX >= 166) {
                  // Ramp 1: 1st Floor (Lobby)
                  msg = state.hasAnnouncedLobbyRampRide ? "" : "You ride down the Easternmost ramp of the East Wing back to the Lobby Level.";
                  nextArea = 'LobbyStairwayAndRamps' as any;
                  nextLevel = 'Floor';
                  nextX_out = nextX;
                  nextY_out = 945;
                  isDescending = true;
                  handled = true;
              } else {
                  // Ramp 2: 2nd Floor
                  msg = state.hasAnnouncedLobbyRampRide ? "" : "You ride up the Western ramp of the East Wing to the Rasta-Manor Second Floor.";
                  nextArea = 'RastaManor2ndFloor' as any;
                  nextLevel = 'Sky';
                  nextX_out = nextX;
                  nextY_out = 945;
                  handled = true;
              }
          }
      }
  }

  // Elevator (NE Corner)
  if (!handled && doorwayStep === 0) {
     const isAtElevator = nextX >= 980 && nextY >= 980;
     if (isAtElevator && (direction === 'North' || direction === 'East')) {
        msg = "You enter the elevator at the Northeast corner. The doors close.";
        nextArea = 'LobbyStairwayAndRamps' as any;
        nextLevel = 'Floor';
        nextX_out = 990;
        nextY_out = 990;
        handled = true;
     }
  }

  if (!handled && doorwayStep === 0) {
    // Archway to spectator area of narrow dressage gym (West wall door)
    if (nextX <= 1 && nextY >= 495 && nextY <= 505 && direction === 'West') {
      msg = "Entering the Narrow Dressage Gym spectator area.";
      nextArea = 'SpectatorArea';
      nextX_out = 495; // Entry point in SpectatorArea (South end archway)
      nextY_out = 10;
      handled = true;
    }
  }

  if (!handled) return null;

  return {
    nextArea,
    nextX: nextX_out,
    nextY: nextY_out,
    nextLevel,
    nextDoorwayStep,
    msg,
    isBlocked: false,
    shouldBark,
    barkMsg,
    barkCount: 1,
    isRampStep,
    isDescending
  };
};
