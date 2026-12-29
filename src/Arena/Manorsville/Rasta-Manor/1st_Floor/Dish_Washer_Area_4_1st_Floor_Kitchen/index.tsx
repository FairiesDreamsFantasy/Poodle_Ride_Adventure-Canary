/**
 * Rasta-Manor (1st_Floor): Dish_Washer_Area_4_1st_Floor_Kitchen
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { AREA_DIMENSIONS } from "../../../../../System/Engine/Core/Constants";
import { DISHWASHER_DESCRIPTIONS } from "../../../../../Description_List/D/DishWasher";

// ============================================================================
// Flattened Module: DishWasherRenderer.tsx
// ============================================================================

export function drawDishWasher(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';

  ctx.save();
  
  // Floor
  ctx.fillStyle = isNight ? '#333333' : '#666666';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Walls
  ctx.fillStyle = isNight ? '#222222' : '#444444';
  ctx.fillRect(0, 0, width, horizon);

  // Insulated Pipes (North wall)
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#dddddd"; // Light gray insulation
  for (let i = 0; i < 3; i++) {
    const py = 40 + i * 40;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
  }
  
  // Red Valve
  const valveX = width * 0.7;
  const valveY = 80;
  ctx.fillStyle = "#ff0000";
  ctx.beginPath();
  ctx.arc(valveX, valveY, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#aa0000";
  ctx.lineWidth = 3;
  ctx.stroke();
  // Handle
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 8px Arial";
  ctx.textAlign = "center";
  ctx.fillText("ON", valveX, valveY + 3);

  // Dishwashing Machines
  for (let i = 0; i < 4; i++) {
    const dx = width * 0.1 + i * (width * 0.2);
    ctx.fillStyle = "#888888";
    ctx.fillRect(dx, horizon - 100, 100, 100);
    ctx.strokeStyle = "#aaaaaa";
    ctx.strokeRect(dx, horizon - 100, 100, 100);
    
    // Steam Venting
    if (state.pixelRatio >= 0.5) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
      for (let j = 0; j < 3; j++) {
        const sx = dx + 20 + j * 20;
        const sy = horizon - 120 - (Math.sin(time / 500 + i + j) * 20);
        ctx.beginPath();
        ctx.arc(sx, sy, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Large Sinks
  ctx.fillStyle = "#aaaaaa";
  ctx.fillRect(width * 0.1, height - 120, width * 0.8, 80);
  ctx.strokeStyle = "#cccccc";
  ctx.strokeRect(width * 0.1, height - 120, width * 0.8, 80);

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/DishWasherCollision.ts
// ============================================================================

export function handleDishWasherCollision(nextX: number, nextY: number) {
  let isBlocked = false;
  let wallDesc = "";
  const width = AREA_DIMENSIONS.DishWasherArea.width;
  const height = AREA_DIMENSIONS.DishWasherArea.height;

  // Machine Collisions
  const isMachines = nextY >= 900;
  const isSinks = nextY <= 120;

  if (isMachines) {
    isBlocked = true;
    wallDesc = DISHWASHER_DESCRIPTIONS.EQUIPMENT;
  } else if (isSinks) {
    isBlocked = true;
    wallDesc = "Large commercial sinks for pre-rinsing dishes.";
  }

  // Boundaries
  if (nextX < 0) {
    // Transition back to Kitchen
    wallDesc = "A door leads West back to the Kitchen.";
  } else if (nextX > width) {
    isBlocked = true;
    wallDesc = "The East wall of the Dishwasher Room.";
  } else if (nextY > height) {
    isBlocked = true;
    wallDesc = "The North wall has insulated pipes connected to each dishwasher, featuring a red valve labeled 'Hot water supply On/Off'.";
  } else if (nextY < 0) {
    isBlocked = true;
    wallDesc = "The South wall of the Dishwasher Room.";
  }

  return { isBlocked, wallDesc };
}
