/**
 * Rasta-Manor (1st_Floor): The_Grand_Playground
 * Flattened single-file room module (Canary Edition).
 */

import { GameState, AREA_DIMENSIONS } from "../../../../../System/AI/In-Game/Logic/GameLogic";
import { GRAND_PLAYGROUND_OBSTACLES } from "../../../../../System/Engine/Core/O/Obstacles";

// ============================================================================
// Flattened Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * The Grand Playground 2-D Animations
 */
export const TheGrandPlayground2D = { name: 'The Grand Playground 2-D' };

// ============================================================================
// Flattened Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * The Grand Playground 3-D Animations
 */
export const TheGrandPlayground3D = { name: 'The Grand Playground 3-D' };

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
 * The Grand Playground Color Palette
 */
export const TheGrandPlaygroundColorPalette = { name: 'The Grand Playground Color Palette' };

// ============================================================================
// Flattened Module: Animations/Geometry/index.tsx
// ============================================================================

/**
 * The Grand Playground Geometry Animations
 */
export const TheGrandPlaygroundGeometry = { name: 'The Grand Playground Geometry' };

// ============================================================================
// Flattened Module: Animations/Pixelations/index.tsx
// ============================================================================

/**
 * The Grand Playground Pixelation Animations
 */
export const TheGrandPlaygroundPixelations = { name: 'The Grand Playground Pixelations' };

// ============================================================================
// Flattened Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * The Grand Playground Polygon Animations
 */
export const TheGrandPlaygroundPolygons = { name: 'The Grand Playground Polygons' };

// ============================================================================
// Flattened Module: Animations/index.tsx
// ============================================================================

export const TheGrandPlaygroundAnimations = {
  name: 'The Grand Playground Animations',
};

// ============================================================================
// Flattened Module: GrandPlaygroundRenderer.tsx
// ============================================================================

function drawTarcistPlaygroundRamp(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState, time: number) {
  const isWarpZone = state.gridX >= 1900;
  if (!isWarpZone) return;

  const rampW = width * 0.15;
  const rampX = width - rampW;
  
  ctx.save();
  
  // 45-degree angle ramp visual
  ctx.fillStyle = "#444444";
  ctx.beginPath();
  if (state.level === 'Floor') {
    ctx.moveTo(rampX, height);
    ctx.lineTo(width, height - 200); // 45-degree slope
    ctx.lineTo(width, height);
  } else {
    ctx.moveTo(rampX, horizon + 100);
    ctx.lineTo(width, horizon);
    ctx.lineTo(width, horizon + 200);
  }
  ctx.closePath();
  ctx.fill();

  // Glass barrier on the left (viewing from East wall)
  ctx.strokeStyle = "rgba(173, 216, 230, 0.7)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(rampX - 5, height);
  ctx.lineTo(rampX - 5, horizon);
  ctx.stroke();

  // 2nd Floor Archway Visual (if at North end of Sky level)
  if (state.level === 'Sky' && state.gridY <= 1400) {
    const archW = 150;
    const archH = 200;
    const archX = width * 0.7;
    const archY = horizon - archH - 20;

    // Violet sky with pink horizon theme for 2nd floor
    const archGrad = ctx.createLinearGradient(archX, archY, archX, archY + archH);
    archGrad.addColorStop(0, "#4B0082"); // Violet
    archGrad.addColorStop(1, "#FFC0CB"); // Pink horizon

    ctx.fillStyle = archGrad;
    ctx.fillRect(archX, archY, archW, archH);
    
    // Gentle Glow
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#FF69B4";
    ctx.strokeStyle = "#FF1493";
    ctx.lineWidth = 4;
    ctx.strokeRect(archX, archY, archW, archH);
    
    // City theme hint (tiny rectangles relative to arch)
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    for (let i = 0; i < 5; i++) {
       ctx.fillRect(archX + 10 + i * 25, archY + archH - 40, 15, 40);
    }
  }

  ctx.restore();
}

/**
 * GRAND INDOOR PLAYGROUND RENDERER
 * A spacious playground with floral rugs and spiral pillars.
 */
export function drawGrandPlayground(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const currentDims = AREA_DIMENSIONS.TheGrandPlayground;

  ctx.save();

  // Floor (White ceramic tile with green floral rugs)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Tiles
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 1;
  const tileSize = 40;
  for (let x = 0; x < width; x += tileSize) {
    ctx.beginPath(); ctx.moveTo(x, horizon); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = horizon; y < height; y += tileSize) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }

  // Rug (Green with flowers, leaving 20ft border)
  const borderWidth = (20 / currentDims.width) * width;
  ctx.fillStyle = '#228B22'; // Forest Green
  ctx.fillRect(borderWidth, horizon + borderWidth, width - 2 * borderWidth, height - horizon - 2 * borderWidth);

  // Flower patterns on rug
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  for (let x = borderWidth + 50; x < width - borderWidth; x += 150) {
    for (let y = horizon + borderWidth + 50; y < height - borderWidth; y += 150) {
      // Simple flower
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5;
        ctx.beginPath();
        ctx.arc(x + Math.cos(angle) * 15, y + Math.sin(angle) * 15, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Walls (Blue sky with rainbow stars, green horizon)
  const skyGradient = ctx.createLinearGradient(0, 0, 0, horizon);
  skyGradient.addColorStop(0, '#87CEEB'); // Sky Blue
  skyGradient.addColorStop(1, '#E0F6FF');
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, horizon);

  // Rainbow Stars
  const colors = ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee'];
  for (let i = 0; i < 50; i++) {
    const sx = Math.random() * width;
    const sy = Math.random() * horizon;
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Green Horizon
  ctx.fillStyle = '#32CD32'; // Lime Green
  ctx.fillRect(0, horizon - 20, width, 20);

  // Pillars (5ft thick, 100ft apart, spiral gold/red/green)
  const pillarWidth = (5 / currentDims.width) * width;
  const pillarSpacing = (100 / currentDims.width) * width;
  for (let x = 0; x < width; x += pillarSpacing) {
    // Pillar body
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(x, 0, pillarWidth, height);
    
    // Spiral pattern
    for (let y = 0; y < height; y += 20) {
      const offset = (y + time / 10) % 60;
      if (offset < 20) ctx.fillStyle = '#d4af37'; // Gold
      else if (offset < 40) ctx.fillStyle = '#ff0000'; // Red
      else ctx.fillStyle = '#008000'; // Green
      ctx.fillRect(x, y, pillarWidth, 10);
    }
  }

  // Perimeter Walkway (50ft wide)
  const walkwayWidth = (50 / currentDims.width) * width;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, height - walkwayWidth, width, walkwayWidth);

  // Brass Barrier Fence (10ft high)
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  const fenceY = height - walkwayWidth - 10;
  ctx.beginPath();
  ctx.moveTo(0, fenceY);
  ctx.lineTo(width, fenceY);
  ctx.stroke();
  for (let x = 0; x < width; x += 30) {
    ctx.beginPath(); ctx.moveTo(x, fenceY); ctx.lineTo(x, height - walkwayWidth); ctx.stroke();
  }

  // Draw Tarcist visuals
  drawTarcistPlaygroundRamp(ctx, width, height, horizon, state, time);

  ctx.restore();
}

// ============================================================================
// Flattened Module: Logic_and_Algorithms/Logic/TheGrandPlaygroundCollision.ts
// ============================================================================

export function handleTheGrandPlaygroundCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar'
): { isBlocked: boolean; wallDesc: string; msg: string } {
  let isBlocked = false;
  let wallDesc = "";
  let msg = "";

  const width = AREA_DIMENSIONS.TheGrandPlayground.width;
  const height = AREA_DIMENSIONS.TheGrandPlayground.height;

  // Sky Level Perimeter Walkway (90 feet wide)
  if (level === 'Sky') {
    const perimeterWidth = 90;
    const inPerimeter = nextX <= perimeterWidth || nextX >= width - perimeterWidth || nextY <= perimeterWidth || nextY >= height - perimeterWidth;
    
    // Check if we are on the ramp transition at x1980-2000
    const onRampArea = nextX >= 1980 && ((nextY >= 1341 && nextY <= 1360.5) || (nextY >= 1959.5 && nextY <= 1979));

    if (!inPerimeter && !onRampArea) {
      isBlocked = true;
      wallDesc = "A glass barrier with a shiny brass rail prevents you from falling into the center of the playground. The perimeter walkway is 90 feet wide here.";
    }
  }

  // Obstacles
  GRAND_PLAYGROUND_OBSTACLES.forEach(obs => {
    // If it's a ramp wall, allow passage at the landing areas
    if (obs.id === 'playground_ramp_railing_left' || obs.id === 'playground_ramp_railing_right') {
      const isTopLanding = nextY >= 1980 && nextY <= 2000;
      const isBottomLanding = nextY >= 1320 && nextY <= 1340;
      if (isTopLanding || isBottomLanding) return;
    }

    if (obs.isWall) {
      if (obs.xMin === obs.xMax) {
        if (((gridX < obs.xMin && nextX >= obs.xMin) || (gridX > obs.xMin && nextX <= obs.xMin)) && nextY >= obs.yMin && nextY <= obs.yMax) {
          isBlocked = true;
          wallDesc = obs.description;
        }
      } else if (obs.yMin === obs.yMax) {
        if (((gridY < obs.yMin && nextY >= obs.yMin) || (gridY > obs.yMin && nextY <= obs.yMin)) && nextX >= obs.xMin && nextX <= obs.xMax) {
          isBlocked = true;
          wallDesc = obs.description;
        }
      }
    } else {
      if (nextX >= obs.xMin && nextX <= obs.xMax && nextY >= obs.yMin && nextY <= obs.yMax) {
        isBlocked = true;
        wallDesc = obs.description;
      }
    }
  });

  // Boundaries for all levels
  if (nextX < 0 || nextX > width || nextY < 0 || nextY > height) {
    // East wall: Allowed transitions (level-agnostic for transitions)
    const isAtFloorDoor = nextY >= 1980 && nextY <= 2000;
    const isAtFloorArchway = nextY >= 410 && nextY <= 430;
    const isAtSkyArchway = nextY >= 1320 && nextY <= 1340;
    
    // South wall: Openings at x0-10 and x1990-2000
    const isAtSouthArcade = nextY <= 0 && ((nextX >= 0 && nextX <= 10) || (nextX >= 1990 && nextX <= 2000));

    // North wall transition to 2nd Floor (y > height)
    const isAtSecondFloorWarp = nextY >= height && nextX >= 1980;

    if ((nextX >= width && (isAtFloorDoor || isAtFloorArchway || isAtSkyArchway)) || isAtSouthArcade || isAtSecondFloorWarp) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (wallDesc === "") {
        if (nextX <= 0) {
          wallDesc = "You have reached the West wall of the Playground. Centered at 1000 feet are welcoming glass sliding doors leading West to the Communal Store.";
        } else if (nextX >= width) {
          if (level === 'Sky') {
            if (nextY < 1320) {
              wallDesc = `A solid 1320-foot wall borders the East perimeter walkway of the Grand Playground here.`;
            } else if (nextY > 1340) {
              wallDesc = `A solid 660-foot wall borders the East perimeter walkway of the Grand Playground here.`;
            } else {
               wallDesc = "A solid wall separates the Playground from the Foyer here.";
            }
          } else {
            wallDesc = "A solid wall separates the Playground from the Foyer here.";
          }
        } else if (nextY >= height) {
          wallDesc = "You have reached the North wall of the Playground.";
        } else if (nextY <= 0) {
          wallDesc = "A solid wall with gold and green horizontal stripes.";
        }
      }
    }
  }

  return { isBlocked, wallDesc, msg };
}
