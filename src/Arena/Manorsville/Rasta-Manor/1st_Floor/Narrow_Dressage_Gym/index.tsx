/**
 * Rasta-Manor (1st_Floor): Narrow_Dressage_Gym
 * Flattened single-file room module (Canary Edition).
 */

import { GameState } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { TILES, BRICKS, METAL_BARS, GLASS_BLOCKS } from "../../../../../System/Building_Blocks/BlocksConstants";
import { drawFloorTiling, drawBuildingBlock } from "../../../../../System/Engine/Science/Graphical_Renderer/General";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Narrow Dressage Gym 2-D Animations
 */
export const NarrowDressageGym2D = { name: 'Narrow Dressage Gym 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Narrow Dressage Gym 3-D Animations
 */
export const NarrowDressageGym3D = { name: 'Narrow Dressage Gym 3-D' };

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
 * Narrow Dressage Gym Color Palette
 */
export const NarrowDressageGymColorPalette = { name: 'Narrow Dressage Gym Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Narrow Dressage Gym Geometry Animations
 */
export const NarrowDressageGymGeometry = { name: 'Narrow Dressage Gym Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Narrow Dressage Gym Pixelation Animations
 */
export const NarrowDressageGymPixelations = { name: 'Narrow Dressage Gym Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Narrow Dressage Gym Polygon Animations
 */
export const NarrowDressageGymPolygons = { name: 'Narrow Dressage Gym Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const NarrowDressageGymAnimations = {
  name: 'Narrow Dressage Gym Animations',
};

// ============================================================================
// Flattened Module: DressageConstants.ts
// ============================================================================

export const DRESSAGE_WIDTH = 1000;

export const DRESSAGE_HEIGHT = 2000;

// Archway to Grand Gym (East end - Center)
export const TO_GYM_X = 1000;

export const TO_GYM_Y_MIN = 990;

export const TO_GYM_Y_MAX = 1010;

// Door to West (Placeholder or next area)
export const TO_WEST_X = 1;

export const TO_WEST_Y_MIN = 990;

export const TO_WEST_Y_MAX = 1010;

export const DRESSAGE_DESCRIPTIONS = {
  START: "You are in the Narrow Dressage Gym (1000x2000), a high-ceilinged arena defined by its architectural elegance and scientific precision. The polished hardwood floors, protected by a shatter-resistant glass overlay, reflect the impact-resistant lights above. Long, precise gallop lines are marked on the floor for advanced riding experiments and dressage training.",
  WALLS: "The walls are constructed from sturdy brick modules, finished with a smooth, warm glaze that catches the glow of the overhead lighting system. Every detail is designed for impact resistance and safety.",
  WINDOWS: "Grand, high-reaching windows dominate the West wall, starting from 10 feet to allow natural light without distracting the rider. To the North, a 10-foot wide window overlooks the West Communal Space, offering a view of the sprawling manor grounds.",
  BARRIER: "A 10-foot high climb-resistant barred fence, made of vertical iron and brass elements, separates the main arena floor from the upper spectator level, ensuring the safety of those below.",
  UPPER_LEVEL: "At 25 feet high, a 20-foot wide glass-floored perimeter walkway offers a breathtaking prospective for spectators. The seating includes long blue and black ergonomic benches with integrated food tables and rounded safety corners. The walkway stretches 990 feet along the North and South walls, providing ample viewing angles.",
  THEME_ARCH: "A magnificent thematic archway stands at the East end, depicting a detailed horseback riding scene with a red barn, ponies, and a traditional farmhouse, serving as the gateway to the Grand Gym.",
  POODLE_BARK: "In this gym, the poodle's bark cycle is 3 for the West and 7 for the East, echoing cleanly off the scientific surroundings.",
  SOUND_PROFILE: "Indoor / Polished Hardwood over Glass",
};

// ============================================================================
// Flattened Module: DressageGymRenderer.ts
// ============================================================================

export function drawDressageGym(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const { gridX, gridY, level } = state;

  // Background - Deep space for arena
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, width, height);

  const viewScale = 0.5; // Scale for top-down view
  
  // Floor: 1000x2000
  // Hardwood planks from centralized blocks
  const hardwood = TILES.find(t => t.id === 'hardwood_plank')!;
  
  ctx.save();
  // Translate to player relative view if needed, but for now we draw static center
  const offsetX = width / 2 - (gridX * viewScale);
  const offsetY = height / 2 - (gridY * viewScale);
  ctx.translate(offsetX, offsetY);

  // Main Arena Floor
  drawFloorTiling(ctx, hardwood, DRESSAGE_WIDTH * viewScale, DRESSAGE_HEIGHT * viewScale, 0, 0, viewScale * 10);
  
  // Glass Overlay (Semi-transparent layer)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.fillRect(0, 0, DRESSAGE_WIDTH * viewScale, DRESSAGE_HEIGHT * viewScale);

  // Gallop Lines
  ctx.strokeStyle = '#ffffff';
  ctx.setLineDash([20, 10]);
  ctx.lineWidth = 2;
  for (let x = 100; x < DRESSAGE_WIDTH; x += 200) {
    ctx.beginPath();
    ctx.moveTo(x * viewScale, 0);
    ctx.lineTo(x * viewScale, DRESSAGE_HEIGHT * viewScale);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Perimeter Walls (Bricks)
  const brick = BRICKS[0];
  ctx.fillStyle = brick.color || '#b35d4d';
  // South Wall (Labels were flipped)
  ctx.fillRect(0, -10, DRESSAGE_WIDTH * viewScale, 10);
  // North Wall
  ctx.fillRect(0, DRESSAGE_HEIGHT * viewScale, DRESSAGE_WIDTH * viewScale, 10);
  // West Wall
  ctx.fillRect(-10, 0, 10, DRESSAGE_HEIGHT * viewScale);
  
  // West Wall Windows (start from 10 feet)
  ctx.fillStyle = 'rgba(135, 206, 235, 0.4)';
  for (let y = 100 * viewScale; y < DRESSAGE_HEIGHT * viewScale; y += 100 * viewScale) {
    ctx.fillRect(-2, y, 4, 30 * viewScale);
  }

  // East Wall
  ctx.fillRect(DRESSAGE_WIDTH * viewScale, 0, 10, DRESSAGE_HEIGHT * viewScale);

  // North Window (overlooks West Communal Space)
  ctx.fillStyle = 'rgba(135, 206, 235, 0.6)';
  ctx.fillRect(200 * viewScale, DRESSAGE_HEIGHT * viewScale - 2, 80 * viewScale, 4); // 40ft wide window for better view

  // Upper Level Walkway (Sky Level)
  if (level === 'Sky') {
     const glassSquare = GLASS_BLOCKS.find(g => g.id === 'glass_square_2x2')!;
     const walkwayWidth = 20 * viewScale;
     ctx.globalAlpha = 0.8;
     // Glass floor around perimeter
     ctx.fillStyle = glassSquare.color || 'rgba(255,255,255,0.3)';
     // South (Labels were flipped)
     ctx.fillRect(0, 0, DRESSAGE_WIDTH * viewScale, walkwayWidth);
     // North
     ctx.fillRect(0, (DRESSAGE_HEIGHT - 20) * viewScale, DRESSAGE_WIDTH * viewScale, walkwayWidth);
     // West
     ctx.fillRect(0, 0, walkwayWidth, DRESSAGE_HEIGHT * viewScale);
     // East
     ctx.fillRect((DRESSAGE_WIDTH - 20) * viewScale, 0, walkwayWidth, DRESSAGE_HEIGHT * viewScale);
     ctx.globalAlpha = 1.0;

     // Archway to Southwest Mezzanine (South end, Sky Level)
     const archX = 494 * viewScale;
     const archW = 12 * viewScale;
     const archY = 0;

     // Sign on top
     ctx.fillStyle = '#FFD700';
     ctx.font = `bold ${12 * viewScale}px sans-serif`;
     ctx.textAlign = 'center';
     ctx.fillText("SOUTHWEST MEZZANINE", (archX + archW/2), archY + 25 * viewScale);

     // Television Screen above archway
     const tvX = archX - 5 * viewScale;
     const tvY = archY - 10 * viewScale;
     const tvW = archW + 10 * viewScale;
     const tvH = 20 * viewScale;
     
     // Bezel
     ctx.fillStyle = '#333';
     ctx.fillRect(tvX, tvY, tvW, tvH);
     
     // Screen
     ctx.fillStyle = '#000';
     ctx.fillRect(tvX + 2, tvY + 2, tvW - 4, tvH - 4);

     // Screen content: Blue sky, Green horizon
     ctx.fillStyle = '#87CEEB'; // Sky blue
     ctx.fillRect(tvX + 2, tvY + 2, tvW - 4, (tvH - 4) / 2);
     ctx.fillStyle = '#228B22'; // Forest green
     ctx.fillRect(tvX + 2, tvY + 2 + (tvH - 4) / 2, tvW - 4, (tvH - 4) / 2);
     
     // Cowboys and Ponies (Simple shapes)
     ctx.fillStyle = '#8B4513'; // Brown pony
     ctx.fillRect(tvX + 5 * viewScale, tvY + 12 * viewScale, 4 * viewScale, 3 * viewScale); 
     ctx.fillStyle = '#CD853F'; // Tan pony
     ctx.fillRect(tvX + 15 * viewScale, tvY + 14 * viewScale, 4 * viewScale, 3 * viewScale);
     
     ctx.fillStyle = '#000'; // Cowboys
     ctx.fillRect(tvX + 6 * viewScale, tvY + 10 * viewScale, 2 * viewScale, 4 * viewScale);
     ctx.fillRect(tvX + 16 * viewScale, tvY + 12 * viewScale, 2 * viewScale, 4 * viewScale);

     // Barred Fence (Metal Bars)
     const brassBar = METAL_BARS.find(m => m.id === 'brass_bar_10ft')!;
     ctx.fillStyle = brassBar.color || '#ffd700';
     // Draw bars along the inner edge of the walkway, skipping archway area
     for (let i = 0; i < DRESSAGE_WIDTH * viewScale; i += 10) {
        if (i >= archX && i <= archX + archW) continue; 
        ctx.fillRect(i, walkwayWidth, 2, 2); // Top perspective of bars
        ctx.fillRect(i, (DRESSAGE_HEIGHT - 20) * viewScale, 2, 2);
     }

     // Seating: Benches (10ft wide)
     const benchW = 10 * viewScale;
     ctx.fillStyle = '#000080'; // Navy Blue for benches
     
     // South Benches with 12ft gap (494-506)
     ctx.fillRect(0, 0, 494 * viewScale, benchW);
     ctx.fillRect(506 * viewScale, 0, (DRESSAGE_WIDTH - 506) * viewScale, benchW);
     
     // North Benches with 12ft gap (494-506)
     ctx.fillRect(0, (DRESSAGE_HEIGHT - 10) * viewScale, 494 * viewScale, benchW);
     ctx.fillRect(506 * viewScale, (DRESSAGE_HEIGHT - 10) * viewScale, (DRESSAGE_WIDTH - 506) * viewScale, benchW);

     // East/West benches (Full)
     ctx.fillRect(0, 0, benchW, DRESSAGE_HEIGHT * viewScale);
     ctx.fillRect((DRESSAGE_WIDTH - 10) * viewScale, 0, benchW, DRESSAGE_HEIGHT * viewScale);
  }

  ctx.restore();

  // HUD/Light Glow
  const grad = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width/2);
  grad.addColorStop(0, 'rgba(255, 230, 200, 0.05)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,width,height);
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/DressageCollision.ts
// ============================================================================

export function handleDressageCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar'
): { isBlocked: boolean; wallDesc: string; msg: string } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";

  // 1st Floor Boundary Checks
  if (nextX < 0 || nextX > DRESSAGE_WIDTH || nextY < 0 || nextY > DRESSAGE_HEIGHT) {
    const isAtGymArch = nextX >= DRESSAGE_WIDTH && nextY >= TO_GYM_Y_MIN && nextY <= TO_GYM_Y_MAX;
    const isAtWestDoor = nextX <= 0 && nextY >= TO_WEST_Y_MIN && nextY <= TO_WEST_Y_MAX;
    
    if (isAtGymArch || isAtWestDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= DRESSAGE_HEIGHT) {
        wallDesc = "The North wall is made of brick. Retractable benches for spectators line the 990-foot segments flanking the pillars.";
      } else if (nextY <= 0) {
        wallDesc = "The South wall is made of brick. Retractable benches for spectators line the 990-foot segments flanking the pillars.";
      } else if (nextX >= DRESSAGE_WIDTH) {
        wallDesc = "The East wall is brick. The thematic equestrian archway to the Grand Gym is in the center.";
      } else if (nextX <= 0) {
        wallDesc = "The West wall features grand windows reaching the ceiling. A 20-foot wide door is in the center.";
      }
    }
  }

  return { isBlocked, wallDesc, msg };
}
