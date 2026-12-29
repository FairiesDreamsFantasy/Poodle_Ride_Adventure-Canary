/**
 * Rasta-Manor (1st_Floor): Simulated_Garden_Area
 * Flattened single-file room module (Canary Edition).
 */

import { AREA_DIMENSIONS } from "../../../../../System/Engine/Core/Constants";
import { GameState, GRID_SIZE } from "../../../../../System/AI/In-Game/Logic/GameLogic";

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
 * Simulated Garden Area Color Palette
 */
export const SIMULATED_GARDEN_AREA_COLORS = {
  floor: '#F8BBD0', // Soft Pink Floor
  rug: '#228B22', // Forest Green Rug
  horizon: '#F48FB1', // Pink Horizon Painting
  flowers: {
    pink: '#F06292',
    white: '#FFFFFF',
    yellow: '#FFEB3B'
  }
};

// ============================================================================
// Flattened Module: Description/Dimensions/index.tsx
// ============================================================================

/**
 * Simulated Garden Area Dimensions
 */
export const SIMULATED_GARDEN_AREA_DIMENSIONS = {
  width: 4000, // feet
  height: 4000, // feet
  rugRadius: 1000, // Central rug radius
  gardenBoundary: 3000, // Start of garden section
};

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Simulated Garden Area 2-D Rendering Logic (Masterpiece Preservation)
 */
export function drawSimulatedGardenArea2D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  viewScale: number,
  time: number
) {
  // 1. Base Floor (Pink)
  ctx.fillStyle = SIMULATED_GARDEN_AREA_COLORS.floor;
  ctx.fillRect(0, 0, width, height);

  // 2. Central Rug (Forest Green)
  const rugRadius = SIMULATED_GARDEN_AREA_DIMENSIONS.rugRadius * viewScale;
  ctx.fillStyle = SIMULATED_GARDEN_AREA_COLORS.rug;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, rugRadius, 0, Math.PI * 2);
  ctx.fill();

  // 3. Horizon Mural (Pink Paintings)
  ctx.strokeStyle = SIMULATED_GARDEN_AREA_COLORS.horizon;
  ctx.lineWidth = 5 * viewScale;
  ctx.strokeRect(10 * viewScale, 10 * viewScale, width - 20 * viewScale, height - 20 * viewScale);

  // 4. Simulated Flowers (Masterpiece - Static / Artisanal)
  const drawFlower = (fx: number, fy: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(fx, fy, 5 * viewScale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFEE58'; // Yellow center
    ctx.beginPath();
    ctx.arc(fx, fy, 2 * viewScale, 0, Math.PI * 2);
    ctx.fill();
  };

  // Artisanal placements (Fixed as part of the masterpiece)
  drawFlower(width * 0.25, height * 0.25, SIMULATED_GARDEN_AREA_COLORS.flowers.pink);
  drawFlower(width * 0.75, height * 0.25, SIMULATED_GARDEN_AREA_COLORS.flowers.white);
  drawFlower(width * 0.25, height * 0.75, SIMULATED_GARDEN_AREA_COLORS.flowers.yellow);
}

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * Simulated Garden Area 3-D Rendering Placeholder
 */
export const SimulatedGardenArea3D = {
  render: (gl: any) => {
    // 3D Placeholder
  }
};

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * Simulated Garden Area Geometry Data
 */
export const SIMULATED_GARDEN_AREA_GEOMETRY = {
  meshes: []
};

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * Simulated Garden Area Pixelation Settings
 */
export const SIMULATED_GARDEN_AREA_PIXELATION = {
  gridSize: 10,
  dithering: true
};

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Simulated Garden Area Polygon Data
 */
export const SIMULATED_GARDEN_AREA_POLYGONS = {
  outlines: []
};

// ============================================================================
// Flattened Module: Description/index.tsx
// ============================================================================

/**
 * Simulated Garden Area Description
 */
export const SIMULATED_GARDEN_AREA_DESCRIPTION = {
  id: 'simulated_garden_area',
  name: 'Simulated Garden Area',
  type: 'Simulated Environment',
  dimensions: SIMULATED_GARDEN_AREA_DIMENSIONS,
  description: 'A large simulated environment featuring artificial flora and artistic horizon murals.',
};

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/SimulatedGardenAreaCollision.ts
// ============================================================================

export function handleSimulatedGardenAreaCollision(
  nextX: number,
  nextY: number,
  isDoorOpen: boolean
): { isBlocked: boolean; wallDesc: string; msg: string } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";

  const width = AREA_DIMENSIONS.SimulatedGardenArea.width;
  const height = AREA_DIMENSIONS.SimulatedGardenArea.height;

  // Boundaries for all levels
  if (nextX < 0) {
    // West wall: 100 circular windows
    isBlocked = true;
    wallDesc = "The west wall features 100 circular windows, each 10 feet in diameter and positioned 9 feet high. They have elegant brass trim and overlook the dining room.";
  } else if (nextX > width) {
    // East wall
    isBlocked = true;
    wallDesc = "A glossy blue wall with a finish that shines in the artificial light.";
  } else if (nextY > height) {
    // North wall transitions to Rugged Play Field
    const isAtNorthArchway = nextX >= 990 && nextX <= 1010;
    if (!isAtNorthArchway) {
      isBlocked = true;
      wallDesc = "A pink horizon painted onto the wall, decorated with white roses, pink roses, daisies, sunflowers, and berry bushes. Through the horizontal pink and white striped archway at the center, you can see the Rugged Play Field.";
    } else {
      msg = "A wide doorway 20 feet wide leads North back to the Rugged Play Field.";
    }
  } else if (nextY < 0) {
    // South wall transitions to Meditation Hall via Sliding Doors
    const isAtSouthArchway = nextX >= 990 && nextX <= 1010;
    if (isAtSouthArchway) {
      if (!isDoorOpen) {
        isBlocked = true;
        wallDesc = "The 20-foot wide sliding door to the Meditation Hall is currently closed.";
      } else {
        msg = "The sliding door is open, leading South to the Meditation Hall.";
      }
    } else {
      isBlocked = true;
      wallDesc = "The South wall features 990-foot segments of solid wood on either side of the 20-foot wide archway. The wall is painted with a beautiful garden scene. An archway at the center leads South back to the Meditation Hall.";
    }
  }

  return { isBlocked, wallDesc, msg };
}

// ============================================================================
// Flattened Module: SimulatedGardenAreaRenderer.tsx
// ============================================================================

const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export function drawSimulatedGardenArea(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState, time: number) {
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  // Floor: Simulation grass (bright green with a slight neon glow)
  ctx.fillStyle = "#32CD32"; // Lime Green
  ctx.fillRect(0, horizon, width, height - horizon);

  // Neon glow effect for grass
  ctx.save();
  ctx.globalAlpha = 0.2;
  const pulse = Math.sin(time * 0.002) * 0.1 + 0.1;
  ctx.fillStyle = "#ADFF2F"; // GreenYellow
  for (let i = 0; i < 50; i++) {
    const gx = (Math.sin(i * 123.45) * 0.5 + 0.5) * width;
    const gy = horizon + (Math.cos(i * 678.90) * 0.5 + 0.5) * (height - horizon);
    ctx.beginPath();
    ctx.arc(gx, gy, 10 + pulse * 20, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Walls
  ctx.fillStyle = "#87CEEB"; // Sky Blue (Simulated sky)
  ctx.fillRect(0, 0, width, horizon);

  // West Wall: Glossy wall (previously had windows)
  if (state.direction === 'West') {
    const dist = state.gridX;
    
    // Glossy sky-blue wall
    ctx.fillStyle = "#87CEEB"; 
    ctx.fillRect(0, 0, width, horizon);
  }

  // East Wall: 100 circular windows (10ft diameter, 9ft high, brass trim)
  if (state.direction === 'East') {
    const dist = Math.abs(2000 - state.gridX);
    const scale = 400 / (dist + 50);
    const winRadius = 50 * scale; 
    const winY = horizon - 90 * scale; 

    // Base Glossy blue wall
    const grad = ctx.createLinearGradient(0, 0, width, horizon);
    grad.addColorStop(0, "#00008B");
    grad.addColorStop(0.5, "#0000FF");
    grad.addColorStop(1, "#00008B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, horizon);

    for (let i = 0; i < 100; i++) {
      const winX = (width / 2) + (i - 50) * 200 * scale;
      
      // Brass trim
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.arc(winX, winY, winRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Glass
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.fill();
    }
  }

  // North Wall: Painted pink horizon with flowers
  if (state.direction === 'North') {
    const dist = Math.abs(2000 - state.gridY);
    const scale = 400 / (dist + 50);
    
    // Pink horizon
    ctx.fillStyle = "#FFC0CB";
    ctx.fillRect(0, 0, width, horizon);

    // Flowers (Roses, Daisies, Sunflowers)
    for (let i = 0; i < 20; i++) {
        const fx = (width / 2) + (i - 10) * 150 * scale;
        const fy = horizon - 50 * scale;
        
        // Sunflower
        ctx.fillStyle = "#FFFF00";
        ctx.beginPath();
        ctx.arc(fx, fy, 20 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#8B4513";
        ctx.beginPath();
        ctx.arc(fx, fy, 8 * scale, 0, Math.PI * 2);
        ctx.fill();
    }

    // Doorway to Rugged Play Field
    const doorW = 200 * scale;
    const doorH = 250 * scale;
    const doorX = width / 2 - doorW / 2;
    const doorY = horizon - doorH;

    ctx.fillStyle = "#000000";
    ctx.fillRect(doorX, doorY, doorW, doorH);

    // Horizontal pink and white striped archway
    ctx.save();
    ctx.lineWidth = 10 * scale;
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = i % 2 === 0 ? "#FFC0CB" : "#FFFFFF";
      ctx.beginPath();
      ctx.arc(width / 2, doorY, (doorW / 2) + i * 5 * scale, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // South Wall: 990-foot wood segments, 20-foot archway
  if (state.direction === 'South') {
    const dist = state.gridY;
    const scale = 400 / (dist + 50);

    // Wood walls
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(0, 0, width, horizon); // Base wood

    // Garden scene painted on the wall (per description)
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = "#90EE90"; // LightGreen for painted garden
    ctx.fillRect(0, 0, width, horizon);
    ctx.restore();

    // Sliding Door to Meditation Hall
    const doorSize = 200 * scale; // 20 feet
    const doorW = doorSize;
    const doorH = doorSize;
    const doorX = width / 2 - doorW / 2;
    const doorY = horizon - doorH;

    // Draw the doorway tunnel
    ctx.fillStyle = "#000000";
    ctx.fillRect(doorX, doorY, doorW, doorH);

    // Archway frame (Original)
    ctx.strokeStyle = "#8B4513";
    ctx.lineWidth = 15 * scale;
    ctx.strokeRect(doorX, doorY, doorW, doorH);

    // Sliding Doors Implementation (Tarsis Effect: sliding + magic vanishing)
    const doorOpenProgress = state.simulatedGardenDoorProgress;
    const leftDoorOffset = -doorW / 2 * doorOpenProgress;
    const rightDoorOffset = doorW / 2 * doorOpenProgress;
    const doorOpacity = 1 - doorOpenProgress * 0.8; // Magical disappearance

    if (doorOpacity > 0.01) {
      ctx.save();
      ctx.globalAlpha = doorOpacity;

      // Left Door
      const lDoorX = doorX + leftDoorOffset;
      ctx.fillStyle = "#A9A9A9"; // Steel base
      ctx.fillRect(lDoorX, doorY, doorW / 2, doorH);
      ctx.strokeStyle = "#D4AF37"; // Brass trim
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(lDoorX, doorY, doorW / 2, doorH);

      // Left Window: Japanese House, Garden, Forest, Blue Sky, Kids in Onesies, Ship
      ctx.fillStyle = "#87CEEB"; // Blue sky
      const winMargin = 20 * scale;
      const winW = (doorW / 2) - winMargin * 2;
      const winH = (doorH / 2) - winMargin * 2;
      const lWinX = lDoorX + winMargin;
      const lWinY = doorY + winMargin;
      ctx.fillRect(lWinX, lWinY, winW, winH);

      // Draw Forest and Garden
      ctx.fillStyle = "#1E5945"; // Forest
      ctx.fillRect(lWinX, lWinY + winH * 0.5, winW, winH * 0.3);
      ctx.fillStyle = "#90EE90"; // Garden
      ctx.fillRect(lWinX, lWinY + winH * 0.8, winW, winH * 0.2);

      // Japanese House
      ctx.fillStyle = "#8B0000"; // Dark red house
      ctx.fillRect(lWinX + winW * 0.1, lWinY + winH * 0.6, winW * 0.3, winH * 0.25);
      ctx.fillStyle = "#000000"; // Pagoda roof
      ctx.beginPath();
      ctx.moveTo(lWinX + winW * 0.05, lWinY + winH * 0.6);
      ctx.lineTo(lWinX + winW * 0.45, lWinY + winH * 0.6);
      ctx.lineTo(lWinX + winW * 0.25, lWinY + winH * 0.5);
      ctx.closePath();
      ctx.fill();

      // Ship on right
      ctx.fillStyle = "#CD7F32"; // Wood ship
      ctx.beginPath();
      ctx.moveTo(lWinX + winW * 0.7, lWinY + winH * 0.7);
      ctx.lineTo(lWinX + winW * 0.95, lWinY + winH * 0.7);
      ctx.lineTo(lWinX + winW * 0.85, lWinY + winH * 0.8);
      ctx.lineTo(lWinX + winW * 0.75, lWinY + winH * 0.8);
      ctx.closePath();
      ctx.fill();

      // Kids in onesies (Babylon-free)
      const colors = ['#FF69B4', '#00FFFF', '#FFFF00'];
      for(let k=0; k<3; k++) {
        ctx.fillStyle = colors[k];
        ctx.beginPath();
        ctx.arc(lWinX + winW * (0.2 + k * 0.1), lWinY + winH * 0.82, 3 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Right Door
      const rDoorX = doorX + doorW / 2 + rightDoorOffset;
      ctx.fillStyle = "#A9A9A9"; // Steel base
      ctx.fillRect(rDoorX, doorY, doorW / 2, doorH);
      ctx.strokeStyle = "#D4AF37"; // Brass trim
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(rDoorX, doorY, doorW / 2, doorH);

      // Right Window: Ethiopia Landscape
      ctx.fillStyle = "#FFD700"; // Gold sky (Savannah feel)
      const rWinX = rDoorX + winMargin;
      ctx.fillRect(rWinX, lWinY, winW, winH);
      
      // Mountains and Lions (simplified)
      ctx.fillStyle = "#8B4513";
      ctx.beginPath();
      ctx.moveTo(rWinX, lWinY + winH * 0.8);
      ctx.lineTo(rWinX + winW * 0.3, lWinY + winH * 0.5);
      ctx.lineTo(rWinX + winW * 0.6, lWinY + winH * 0.8);
      ctx.fill();
      
      ctx.fillStyle = "#DAA520"; // Lion of Judah simplified
      ctx.fillRect(rWinX + winW * 0.7, lWinY + winH * 0.75, 10 * scale, 10 * scale);

      ctx.restore();
    }
  }
}

// ============================================================================
// Flattened Module: Wall/East/Animations/index.tsx
// ============================================================================

export const EastWallAnimations = {
  transition: 'fade-in',
  effects: ['Interactive botanical growth indicators'],
  duration: 500,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/East/Description/index.tsx
// ============================================================================

export const EastWallDescription = {
  text: 'The East wall includes botanical sensors mapping artificial sunlight and water moisture inside the simulated enclosure.',
  ceilingDetails: 'The transparent glass ceiling rests atop the wall, letting in bright simulated sunlight beams.',
  information: {
    sensorCount: 16,
    soilMoistureStatus: 'Healthy',
  },
};

// ============================================================================
// Flattened Module: Wall/East/General/index.tsx
// ============================================================================

export const EastWallGeneral = {
  material: 'Stained oak paneling with polished brass fixtures',
  solid: true,
  height: 45,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/East/index.tsx
// ============================================================================

export const EastWall = {
  id: 'Simulated_Garden_East_Wall',
  name: 'East Wall',
  general: EastWallGeneral,
  description: EastWallDescription,
  animations: EastWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/General/index.tsx
// ============================================================================

export const SimulatedGardenWallGeneral = {
  type: 'Simulated Wall Grid',
  count: 4,
  ceilingDetail: {
    material: 'Glass Ceiling',
    solidSpansWidthFeet: 90,
    description: 'A spectacular geometric glass ceiling with 90-foot-wide solid support frames.'
  }
};

// ============================================================================
// Flattened Module: Wall/North/Animations/index.tsx
// ============================================================================

export const NorthWallAnimations = {
  transition: 'fade-in',
  effects: ['Subtle holographic weather projections'],
  duration: 500,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/North/Description/index.tsx
// ============================================================================

export const NorthWallDescription = {
  text: 'The North wall features a massive high-tech climate control interface and a sliding glass door leading to the adjacent Meditation Hall.',
  ceilingDetails: 'Rises up to meet a spectacular geometric glass ceiling with 90-foot-wide solid support frames that are not glass, providing strength and architectural framing.',
  information: {
    doorState: 'sliding closed',
    sensorReadout: 'Optimal artificial climate active',
  },
};

// ============================================================================
// Flattened Module: Wall/North/General/index.tsx
// ============================================================================

export const NorthWallGeneral = {
  material: 'Double-paned solar-charging glass and steel girders',
  solid: true,
  height: 45,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/North/index.tsx
// ============================================================================

export const NorthWall = {
  id: 'Simulated_Garden_North_Wall',
  name: 'North Wall',
  general: NorthWallGeneral,
  description: NorthWallDescription,
  animations: NorthWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/South/Animations/index.tsx
// ============================================================================

export const SouthWallAnimations = {
  transition: 'fade-in',
  effects: ['Flickering sunlight shadow simulations'],
  duration: 500,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/South/Description/index.tsx
// ============================================================================

export const SouthWallDescription = {
  text: 'The South wall supports several mechanical vents simulating natural afternoon cross-breezes across the garden flora.',
  ceilingDetails: 'Flanked by the overhead 90-foot-wide solid spans framing the elegant glass panels.',
  information: {
    ventSpeed: 'Medium',
    ivyVibrancy: 'Optimal',
  },
};

// ============================================================================
// Flattened Module: Wall/South/General/index.tsx
// ============================================================================

export const SouthWallGeneral = {
  material: 'Textured concrete with simulated ivy overlay',
  solid: true,
  height: 45,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/South/index.tsx
// ============================================================================

export const SouthWall = {
  id: 'Simulated_Garden_South_Wall',
  name: 'South Wall',
  general: SouthWallGeneral,
  description: SouthWallDescription,
  animations: SouthWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/West/Animations/index.tsx
// ============================================================================

export const WestWallAnimations = {
  transition: 'fade-in',
  effects: ['Mist visualization overlays'],
  duration: 500,
  active: true,
};

// ============================================================================
// Flattened Module: Wall/West/Description/index.tsx
// ============================================================================

export const WestWallDescription = {
  text: 'The West wall has integrated water pipes that feed the misting nozzles of the gardens sprinkler system.',
  ceilingDetails: 'Flanked by the overhead 90-foot-wide solid spans framing the elegant glass panels.',
  information: {
    misterStatus: 'Off',
    waterPressure: 'Normal',
  },
};

// ============================================================================
// Flattened Module: Wall/West/General/index.tsx
// ============================================================================

export const WestWallGeneral = {
  material: 'Reinforced basalt pillars',
  solid: true,
  height: 45,
  width: 4000,
};

// ============================================================================
// Flattened Module: Wall/West/index.tsx
// ============================================================================

export const WestWall = {
  id: 'Simulated_Garden_West_Wall',
  name: 'West Wall',
  general: WestWallGeneral,
  description: WestWallDescription,
  animations: WestWallAnimations,
};

// ============================================================================
// Flattened Module: Wall/index.tsx
// ============================================================================

export const SimulatedGardenWallRegistry = {
  North: NorthWall,
  South: SouthWall,
  East: EastWall,
  West: WestWall,
};

// ============================================================================
// Flattened Module: index.tsx
// ============================================================================

export const SimulatedGardenArea = {
  ...SIMULATED_GARDEN_AREA_DESCRIPTION,
  walls: SimulatedGardenWallRegistry
};
