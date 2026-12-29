/**
 * Rasta-Manor (1st_Floor): Kitchen
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, AREA_DIMENSIONS } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { drawKitchenCook, drawKitchenStaff } from "../../../../../Characters/Kitchen_Staff/KitchenStaff";
import { KITCHEN_DESCRIPTIONS } from "../../../../../Description_List/K/Kitchen";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Kitchen 2-D Animations
 */
export const Kitchen2D = { name: 'Kitchen 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Kitchen 3-D Animations
 */
export const Kitchen3D = { name: 'Kitchen 3-D' };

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
 * Kitchen Color Palette
 */
export const KitchenColorPalette = { name: 'Kitchen Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Kitchen Geometry Animations
 */
export const KitchenGeometry = { name: 'Kitchen Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Kitchen Pixelation Animations
 */
export const KitchenPixelations = { name: 'Kitchen Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Kitchen Polygon Animations
 */
export const KitchenPolygons = { name: 'Kitchen Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const KitchenAnimations = {
  name: 'Kitchen Animations',
};

// ============================================================================
// Flattened Module: KitchenRenderer.tsx
// ============================================================================

export function drawKitchen(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';

  ctx.save();
  
  // Floor (Non-slip ceramic tiles)
  ctx.fillStyle = isNight ? '#444444' : '#888888';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Grid lines for tiles
  ctx.strokeStyle = "rgba(0,0,0,0.1)";
  ctx.lineWidth = 1;
  for (let i = 0; i < width; i += 50) {
    ctx.beginPath(); ctx.moveTo(i, horizon); ctx.lineTo(i, height); ctx.stroke();
  }
  for (let i = horizon; i < height; i += 50) {
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
  }

  // Walls (Fire-resistant)
  ctx.fillStyle = isNight ? '#333333' : '#666666';
  ctx.fillRect(0, 0, width, horizon);

  // Equipment: Electric wall ovens
  ctx.fillStyle = "#222222";
  ctx.fillRect(width * 0.1, horizon - 150, 100, 120);
  ctx.fillStyle = "#444444";
  ctx.fillRect(width * 0.1 + 10, horizon - 140, 80, 40); // Oven window

  // Japanese cooking range
  ctx.fillStyle = "#333333";
  ctx.fillRect(width * 0.4, horizon - 100, 200, 100);
  ctx.fillStyle = "#ff4500"; // Burners
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(width * 0.4 + 40 + i * 40, horizon - 90, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Commercial Sinks
  ctx.fillStyle = "#aaaaaa";
  ctx.fillRect(width * 0.7, horizon - 80, 150, 60);
  ctx.fillStyle = "#888888";
  ctx.fillRect(width * 0.7 + 10, horizon - 70, 60, 40);
  ctx.fillRect(width * 0.7 + 80, horizon - 70, 60, 40);

  // Walk-in Freezer
  ctx.fillStyle = "#dddddd";
  ctx.fillRect(width * 0.05, horizon - 200, 80, 200);
  ctx.strokeStyle = "#999999";
  ctx.strokeRect(width * 0.05, horizon - 200, 80, 200);

  // Food Carts
  ctx.fillStyle = "#555555";
  ctx.fillRect(width * 0.3, height - 100, 60, 80);
  ctx.fillStyle = "#000000";
  ctx.beginPath(); ctx.arc(width * 0.3 + 10, height - 15, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(width * 0.3 + 50, height - 15, 5, 0, Math.PI * 2); ctx.fill();

  // --- Render Kitchen Staff ---
  
  // 8 Cooks (Female, White, Rastafarian, Vintage dresses)
  // Positioned near ovens and range (North side of floor)
  const cookPositions = [
    { x: 150, y: 520 }, { x: 250, y: 540 },
    { x: 400, y: 560 }, { x: 500, y: 580 }, { x: 600, y: 530 },
    { x: 450, y: 550 }, { x: 550, y: 570 }, { x: 200, y: 590 }
  ];
  
  cookPositions.forEach((pos, i) => {
    drawKitchenCook(ctx, pos.x, pos.y, 0.8, time + i * 100);
  });

  // 14 Other Staff Members
  // Scattered near sinks, freezer, and carts
  const staffPositions = [
    { x: 750, y: 550 }, { x: 800, y: 600 }, { x: 850, y: 580 }, // Near sinks
    { x: 100, y: 550 }, { x: 150, y: 530 }, // Near freezer
    { x: 320, y: 850 }, { x: 380, y: 880 }, // Near food cart
    { x: 700, y: 800 }, { x: 200, y: 820 }, { x: 500, y: 750 }, // Middle
    { x: 900, y: 900 }, { x: 100, y: 920 }, { x: 600, y: 910 }, { x: 800, y: 850 } // South
  ];

  staffPositions.forEach((pos, i) => {
    drawKitchenStaff(ctx, pos.x, pos.y, 0.7, time + i * 200);
  });

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/KitchenCollision.ts
// ============================================================================

export function handleKitchenCollision(nextX: number, nextY: number) {
  let isBlocked = false;
  let wallDesc = "";
  const width = AREA_DIMENSIONS.Kitchen.width;
  const height = AREA_DIMENSIONS.Kitchen.height;

  // Equipment Collisions
  const isOvens = nextX >= 100 && nextX <= 200 && nextY >= 850;
  const isRange = nextX >= 400 && nextX <= 600 && nextY >= 900;
  const isSinks = nextX >= 700 && nextX <= 850 && nextY >= 920;
  const isFreezer = nextX >= 50 && nextX <= 130 && nextY >= 800;
  const isCarts = nextX >= 300 && nextX <= 360 && nextY <= 100;

  // Staff and Cooks Collisions
  const isNearCook = (nextX >= 100 && nextX <= 650) && (nextY >= 410 && nextY <= 480);
  const isNearStaff = ((nextX >= 700 && nextX <= 900) && (nextY >= 400 && nextY <= 450)) || 
                      ((nextX >= 50 && nextX <= 200) && (nextY >= 450 && nextY <= 470)) || 
                      ((nextX >= 300 && nextX <= 400) && (nextY >= 120 && nextY <= 150)) || 
                      ((nextX >= 100 && nextX <= 950) && (nextY >= 80 && nextY <= 250));

  if (isOvens || isRange || isSinks) {
    isBlocked = true;
    wallDesc = KITCHEN_DESCRIPTIONS.EQUIPMENT;
  } else if (isFreezer) {
    isBlocked = true;
    wallDesc = "A large walk-in freezer is located in the corner.";
  } else if (isCarts) {
    isBlocked = true;
    wallDesc = "Food carts are ready for transporting meals.";
  } else if (isNearCook) {
    isBlocked = true;
    wallDesc = "A Rastafarian cook in a vintage white dress and indigo apron is busy preparing food. Her attire is modest and professional, strictly Babylon-Free.";
  } else if (isNearStaff) {
    isBlocked = true;
    wallDesc = "A kitchen staff member is hard at work, maintaining the high standards of Rasta-Manor.";
  }

  // Boundaries
  if (nextX < 0) {
    isBlocked = true;
    wallDesc = "The West wall of the kitchen.";
  } else if (nextX > width) {
    // Transition to Dishwasher Area handled in Transitions
    wallDesc = "A door leads East to the Dishwasher Room.";
  } else if (nextY > height) {
    isBlocked = true;
    wallDesc = "The North wall of the kitchen.";
  } else if (nextY < 0) {
    // Transition to Back Porch handled in Transitions
    wallDesc = "A door leads South to the Back Porch.";
  }

  return { isBlocked, wallDesc };
}
