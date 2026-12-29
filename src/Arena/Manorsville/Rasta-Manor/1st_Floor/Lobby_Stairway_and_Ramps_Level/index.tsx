/**
 * Rasta-Manor (1st_Floor): Lobby_Stairway_and_Ramps_Level
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { AREA_DIMENSIONS } from "../../../../../System/Engine/Core/Constants";

// ============================================================================
// Flattened Module: LobbyConstants.ts
// ============================================================================

/**
 * LobbyConstants.ts
 * Specific measurements for "Stairways and Ramps Southwest" (Lobby_Stairway_and_Ramps_Level).
 */

export const LOBBY_WIDTH = 1000;

export const LOBBY_HEIGHT = 1000;

// East Archway (to Meditation Hall Library)
export const EAST_ARCH_X = 1000;

export const EAST_ARCH_Y_MIN = 490;

export const EAST_ARCH_Y_MAX = 510;

export const EAST_ARCH_WIDTH = 20;

// West Glass Door (to Outside West Manor Path)
export const WEST_DOOR_X = 1;

export const WEST_DOOR_Y_MIN = 490;

export const WEST_DOOR_Y_MAX = 510;

export const WEST_DOOR_WIDTH = 20;

// Elevator (Northeast Corner)
export const ELEVATOR_SIZE = 20;

export const ELEVATOR_X_MIN = 980;

export const ELEVATOR_X_MAX = 1000;

export const ELEVATOR_Y_MIN = 980;

export const ELEVATOR_Y_MAX = 1000;

// Elevator Door (West Side - Interactive from inside)
export const ELEVATOR_DOOR_WIDTH = 10;

export const ELEVATOR_DOOR_Y_CENTER = 990;

// Ramps Enclosure (Northwest Corner)
export const RAMP_ENCLOSURE_X_MIN = 1;

export const RAMP_ENCLOSURE_X_MAX = 220;

export const RAMP_ENCLOSURE_Y_MIN = 950;

export const RAMP_ENCLOSURE_Y_MAX = 1000;

// Ramp Components
export const LANDING_WIDTH = 30;

export const LANDING_HEIGHT = 50;

export const RAMP_SLOPE_LENGTH = 160;

// Pillars spacing
export const PILLAR_SPACING = 50;

export const PILLAR_RADIUS = 2;

// ============================================================================
// Flattened Module: LobbyRenderer.tsx
// ============================================================================

export function drawLobbyStairwayAndRamps(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  ctx.save();

  // Floor: white ceramic tiles
  const floorZLimit = state.pixelRatio < 1 ? 10 : 20;
  for (let z = floorZLimit; z > 0; z--) {
    const y1 = horizon + (1 / z) * 500;
    const y2 = z === 1 ? height : horizon + (1 / (z - 1)) * 500;
    const h = y2 - y1;
    
    for (let x = 0; x < 10; x++) {
      const x1 = (x / 10) * width;
      const x2 = ((x + 1) / 10) * width;
      const w = x2 - x1;
      
      const isAlt = (z + x) % 2 === 0;
      ctx.fillStyle = isAlt ? (isNight ? '#cccccc' : '#ffffff') : (isNight ? '#bbbbbb' : '#f0f0f0');
      ctx.fillRect(x1, y1, w, h);
      
      // Tile grout
      ctx.strokeStyle = '#dddddd';
      ctx.lineWidth = 1;
      ctx.strokeRect(x1, y1, w, h);
    }
  }

  // Walls: White with ceramic tiles look
  ctx.fillStyle = isNight ? '#333333' : (isEvening ? '#555555' : '#ffffff');
  ctx.fillRect(0, 0, width, horizon);

  // Ceiling
  const ceilingGrad = ctx.createLinearGradient(0, 0, 0, horizon);
  ceilingGrad.addColorStop(0, isNight ? '#000000' : '#222222');
  ceilingGrad.addColorStop(1, isNight ? '#111111' : '#444444');
  ctx.fillStyle = ceilingGrad;
  ctx.fillRect(0, 0, width, horizon * 0.4);

  // North Wall (with Elevator and Ramps)
  if (state.direction === 'North') {
    const dist = Math.abs(state.gridY - 1000);
    if (dist <= 150 || state.isRampStep) {
      const scale = 400 / (dist + 50);
      
      // Draw Ramps Enclosure (NW - x1 to x220)
      if (state.gridX <= 300 || state.isRampStep) {
        const enclosureX = (width / 2) - (LOBBY_WIDTH / 2 - 110) * scale;
        const enclosureW = 220 * scale;
        const enclosureH = 200 * scale;
        
        ctx.save();
        if (state.isRampStep) {
          ctx.translate(width / 2, height / 2);
          ctx.rotate(Math.PI / 4);
          ctx.translate(-width / 2, -height / 2);
        }

        // Enclosure background
        ctx.fillStyle = "#606060";
        ctx.fillRect(enclosureX, horizon - enclosureH, enclosureW, enclosureH);
        
        // West Wing (X 1-110)
        const wwX = enclosureX;
        const wwW = 110 * scale;
        
        // Ramp 1 (Mezzanine): X 1-55
        ctx.fillStyle = "#8B0000"; // Deep Red
        ctx.fillRect(wwX + 2*scale, horizon - 50*scale, 53*scale, 45*scale);
        
        // Ramp 2 (Cellar): X 56-110
        ctx.fillStyle = "#556B2F"; // Dark Olive Green for Cellar
        ctx.fillRect(wwX + 56*scale, horizon - 50*scale, 53*scale, 45*scale);

        // East Wing (X 111-220)
        const ewX = enclosureX + 111 * scale;
        const ewW = 110 * scale;

        // Ramp 1 (Mezzanine): X 166-220
        ctx.fillStyle = "#8B0000";
        ctx.fillRect(enclosureX + 166*scale, horizon - 50*scale, 53*scale, 45*scale);

        // Ramp 2 (Cellar): X 111-165
        ctx.fillStyle = "#556B2F";
        ctx.fillRect(enclosureX + 111*scale, horizon - 50*scale, 53*scale, 45*scale);

        // Railing logic for Lobby: Southern barrier except at X=220 side
        ctx.strokeStyle = "#silver";
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(enclosureX, horizon - 5 * scale);
        ctx.lineTo(enclosureX + 220 * scale, horizon - 5 * scale); // Southern railing
        ctx.stroke();

        // Marker at 220 (The Side Entrance)
        ctx.fillStyle = "#FFFF00"; // Yellow marker
        ctx.beginPath();
        ctx.arc(enclosureX + 220*scale, horizon - 25*scale, 5*scale, 0, Math.PI*2);
        ctx.fill();

        ctx.restore();
      }

      // Draw Elevator (NE - x985 to x1000)
      if (state.gridX >= 800) {
        const elevatorX = (width / 2) + (LOBBY_WIDTH / 2 - 7.5) * scale;
        const elevatorW = 15 * scale;
        const elevatorH = 150 * scale;
        ctx.fillStyle = "#c0c0c0"; // Metallic
        ctx.fillRect(elevatorX - elevatorW / 2, horizon - elevatorH, elevatorW, elevatorH);
      }
    }
  }

  // Ceiling Lights: Pink
  const lightX = [0.2, 0.5, 0.8];
  lightX.forEach(lx => {
    const lxPos = lx * width;
    const lyPos = horizon * 0.2;
    const grad = ctx.createRadialGradient(lxPos, lyPos, 0, lxPos, lyPos, 50);
    grad.addColorStop(0, "rgba(255, 192, 203, 0.8)"); // Pink
    grad.addColorStop(1, "rgba(255, 192, 203, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(lxPos, lyPos, 50, 0, Math.PI * 2);
    ctx.fill();
  });

  // East Wall (Archway to Library)
  if (state.direction === 'East') {
    const dist = Math.abs(state.gridX - 1000);
    if (dist <= 150) {
      const scale = 400 / (dist + 50);
      const archW = 300 * scale;
      const archH = 450 * scale;
      const archX = width / 2 - archW / 2;
      const archY = horizon - archH;

      // Simple Archway opening
      ctx.fillStyle = isNight ? "#111111" : "#222222";
      ctx.fillRect(archX, archY, archW, archH);
      
      // Decorative trim
      ctx.strokeStyle = "#silver";
      ctx.lineWidth = 10 * scale;
      ctx.strokeRect(archX, archY, archW, archH);
    }
  }

  // West Wall (Windows, Stairway, and Glass Door)
  if (state.direction === 'West') {
    const dist = Math.abs(state.gridX - 0);
    if (dist <= 250) {
      const scale = 400 / (dist + 50);
      
      // Large windows
      ctx.fillStyle = "rgba(173, 216, 230, 0.4)";
      for (let i = 0; i < 3; i++) {
        const winX = 20 + i * 300 * scale;
        if (winX < width) {
            ctx.fillRect(winX, horizon - 300 * scale, 200 * scale, 200 * scale);
        }
      }

      // West Glass Door (y490-510)
      if (state.gridY >= 400 && state.gridY <= 600) {
          const doorW = 300 * scale;
          const doorH = 450 * scale;
          const doorX = width / 2 - doorW / 2;
          const doorY = horizon - doorH;

          // Glass Door Frame
          ctx.strokeStyle = "#444444";
          ctx.lineWidth = 15 * scale;
          ctx.strokeRect(doorX, doorY, doorW, doorH);

          // Glass Panel
          ctx.fillStyle = "rgba(135, 206, 235, 0.5)";
          ctx.fillRect(doorX + 5*scale, doorY + 5*scale, doorW - 10*scale, doorH - 10*scale);
          
          // Reflections
          ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
          ctx.beginPath();
          ctx.moveTo(doorX + 50*scale, doorY + 50*scale);
          ctx.lineTo(doorX + doorW - 50*scale, doorY + doorH - 50*scale);
          ctx.stroke();

          // Door Handle
          ctx.fillStyle = "#silver";
          ctx.fillRect(doorX + doorW - 40 * scale, doorY + doorH * 0.5, 15 * scale, 40 * scale);
      }

      // Southwest Stairway (optimized width)
      if (state.gridY <= 300) {
        const stairX = width / 2 - 200 * scale;
        const stairW = 400 * scale;
        ctx.fillStyle = "#a52a2a"; // Reddish-brown steps
        for(let i=0; i<10; i++) {
          ctx.fillRect(stairX + i * 20 * scale, horizon - (i+1) * 20 * scale, stairW - i*40*scale, 20 * scale);
        }
      }
    }
  }

  // Pillars (Spaced 50 feet apart)
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 1;
  for (let px = 50; px < LOBBY_WIDTH; px += 50) {
    for (let py = 50; py < LOBBY_HEIGHT; py += 50) {
      // Avoid blocking areas
      const inElevator = px >= 980 && py >= 980;
      const inRamps = px <= 230 && py >= 940;
      const inDoor = px >= 980 && py >= 480 && py <= 520;
      const inStairs = px <= 100 && py <= 100;
      
      if (!inElevator && !inRamps && !inDoor && !inStairs) {
         // Perspective rendering of pillars would go here
         // For now, simplified representation
      }
    }
  }
  ctx.restore();

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/LobbyCollision.ts
// ============================================================================

export const handleLobbyCollision = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: string,
  nextLevel: string,
  state: any
) => {
  const dims = AREA_DIMENSIONS.LobbyStairwayAndRamps;
  let isBlocked = false;
  let barkMsg = "";
  let finalNextLevel = nextLevel;
  let finalNextArea = "LobbyStairwayAndRamps";

  const clampedX = Math.max(0, Math.min(dims.width, nextX));
  const clampedY = Math.max(0, Math.min(dims.height, nextY));

  // Access points
  const isAtWestDoor = clampedX <= 1 && clampedY >= WEST_DOOR_Y_MIN && clampedY <= WEST_DOOR_Y_MAX;
  const isAtEastArch = clampedX >= dims.width - 1 && clampedY >= EAST_ARCH_Y_MIN && clampedY <= EAST_ARCH_Y_MAX;
  
  // Boundary check
  if (clampedX <= 1 || clampedX >= dims.width - 1 || clampedY <= 1 || clampedY >= dims.height - 1) {
    if (!isAtWestDoor && !isAtEastArch) {
      isBlocked = true;
    }
  }

  // Elevator Block (NE Corner: 980-1000, 980-1000)
  const insideElevator = gridX >= ELEVATOR_X_MIN && gridY >= ELEVATOR_Y_MIN;
  const enteringElevator = nextX >= ELEVATOR_X_MIN && nextY >= ELEVATOR_Y_MIN;

  if (enteringElevator) {
    // Check if entering through the door on the West side of the cab
    const isAtElevatorDoor = nextX <= ELEVATOR_X_MIN + 2 && nextY >= 985 && nextY <= 995;
    if (isAtElevatorDoor) {
      if (!state.isElevatorDoorOpen && !insideElevator) {
        isBlocked = true; // Closed door blocks entry
      }
    } else if (!insideElevator) {
      isBlocked = true; // Wall blocks entry
    }
  }

  if (insideElevator && !enteringElevator) {
    // If leaving the elevator, must go through the door and it must be open
    const isAtElevatorDoor = nextX <= ELEVATOR_X_MIN + 2 && nextY >= 985 && nextY <= 995;
    if (!isAtElevatorDoor || !state.isElevatorDoorOpen) {
      isBlocked = true;
    }
  }

  // Ramps Enclosure (NW Corner: 1-220, 950-1000)
  // User: "At the 220 feet marker from the west wall; there's no arbitrary railing there; this is ideal for entering the tarsis ramps."
  if (clampedX <= RAMP_ENCLOSURE_X_MAX && clampedY >= RAMP_ENCLOSURE_Y_MIN) {
      const isEnteringFromSouth = gridY < RAMP_ENCLOSURE_Y_MIN;
      const isEnteringFromEast = gridX > RAMP_ENCLOSURE_X_MAX;
      
      // If entering from South, we might want to block it if there's a railing
      // But the user specifically called out the East side (220) as the ideal entry.
      if (isEnteringFromSouth) {
          isBlocked = true;
          barkMsg = "A sturdy brass railing lines the front of the ramp enclosure. The entrance is further East at the 220 feet marker.";
      }
      
      // If already inside or entering from East, we allow it.
  }

  return { 
    isBlocked, 
    gridX: isBlocked ? gridX : nextX, 
    gridY: isBlocked ? gridY : nextY, 
    barkMsg,
    nextLevel: finalNextLevel,
    nextArea: finalNextArea
  };
};
