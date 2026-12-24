/**
 * src/Arena/Emerald_Lantern_Garden/General/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * World 1, Level 4 (Canary Rearranged Lineup): Emerald Lantern Garden
 *
 * Exploratory 1,100 × 1,100 ft enchanted emerald fantasy garden featuring
 * glowing amber fairy lanterns, rainbow stepping-stone rings, weeping willow
 * canopies, a sparkling crystal brook, and a North Portal Gate advancing into
 * Level 5 (Do You Remember This).
 */

import { GameState } from '@/src/System/Engine/Core/Types';

export const EMERALD_LANTERN_GARDEN_META = {
  areaId: 'Emerald_Lantern_Garden' as const,
  name: 'Emerald Lantern Garden',
  arenaStyle: 'exploratory' as const,
  widthFeet: 1100,
  heightFeet: 1100,
  northGateWidthFeet: 96,
  surface: 'EmeraldGrass' as const,
  primaryColor: '#1B8A5A',
  accentColor: '#FFD166',
  theme: 'fantasy_emerald_garden',
};

const STEPPING_STONE_COLORS = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'];

export function drawEmeraldLanternGarden(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const horizonY = 166 * scaleY;
  const worldW = EMERALD_LANTERN_GARDEN_META.widthFeet;
  const worldH = EMERALD_LANTERN_GARDEN_META.heightFeet;

  // 1. Enchanted Mint-Gold & Teal Fantasy Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#0081A7');
  skyGrad.addColorStop(0.55, '#00AFB9');
  skyGrad.addColorStop(1, '#FDFCDC');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Floating Golden Fireflies & Fairy Lanterns across the Garden Canopy
  for (let i = 0; i < 16; i++) {
    const lx = ((i * 71 + 35) % 960) * scaleX;
    const ly = (42 + (i % 4) * 24) * scaleY + Math.sin(time * 0.0028 + i) * 6 * scaleY;
    ctx.fillStyle = 'rgba(255, 209, 102, 0.30)';
    ctx.beginPath();
    ctx.arc(lx, ly, 12 * scaleX, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFE66D';
    ctx.beginPath();
    ctx.arc(lx, ly, 4.5 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Lush Emerald Fairy Meadow Ground
  const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  groundGrad.addColorStop(0, '#2EC4B6');
  groundGrad.addColorStop(0.45, '#1B8A5A');
  groundGrad.addColorStop(1, '#0F4C3A');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Perspective Garden Paths & Weeping Willow Horizon
  const sway = Math.sin(time * 0.002) * 5 * scaleX;
  for (let i = 0; i < 9; i++) {
    const wx = (55 + i * 114) * scaleX;
    // Willow Canopy
    ctx.fillStyle = i % 2 === 0 ? '#06D6A0' : '#2A9D8F';
    ctx.beginPath();
    ctx.ellipse(wx + sway * 0.6, horizonY - 12 * scaleY, 34 * scaleX, 24 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();
    // Glowing Blossom Accent
    ctx.fillStyle = i % 2 === 0 ? '#FF8FA3' : '#FFD166';
    ctx.beginPath();
    ctx.arc(wx + sway, horizonY - 6 * scaleY, 5 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sparkling Crystal Brook Ribbon
  const shimmer = Math.sin(time * 0.004) * 8 * scaleX;
  ctx.fillStyle = 'rgba(72, 202, 228, 0.55)';
  ctx.beginPath();
  ctx.ellipse(width * 0.5 + shimmer * 0.3, horizonY + 86 * scaleY, 210 * scaleX, 20 * scaleY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rainbow Stepping-Stone Ring
  for (let s = 0; s < 10; s++) {
    const angle = (s / 10) * Math.PI * 2 + time * 0.0003;
    const sx = width * 0.5 + Math.cos(angle) * 145 * scaleX;
    const sy = horizonY + 86 * scaleY + Math.sin(angle) * 34 * scaleY;
    ctx.fillStyle = STEPPING_STONE_COLORS[s % STEPPING_STONE_COLORS.length];
    ctx.beginPath();
    ctx.ellipse(sx, sy, 14 * scaleX, 6 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. North Portal Gate Beacon -> Level 5 (Do You Remember This)
  const distToNorth = Math.max(0, worldH - state.gridY);
  const proximity = 1 - Math.min(1, distToNorth / worldH);
  const gateW = (96 + proximity * 124) * scaleX;
  const gateH = (64 + proximity * 56) * scaleY;
  const gateCenterX = width * 0.5 - ((state.gridX - worldW / 2) / worldW) * 260 * scaleX;

  ctx.save();
  ctx.strokeStyle = '#FFD166';
  ctx.lineWidth = 5;
  ctx.strokeRect(gateCenterX - gateW / 2, horizonY - gateH + 12 * scaleY, gateW, gateH);
  const pulse = 0.28 + Math.sin(time * 0.004) * 0.12;
  ctx.fillStyle = `rgba(6, 214, 160, ${pulse.toFixed(2)})`;
  ctx.fillRect(gateCenterX - gateW / 2 + 3, horizonY - gateH + 15 * scaleY, gateW - 6, gateH - 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('GARDEN NORTH PORTAL -> LEVEL 5', gateCenterX, horizonY - gateH + 4 * scaleY);
  ctx.restore();

  // Exploratory Arena Banner
  ctx.fillStyle = 'rgba(6, 40, 32, 0.72)';
  ctx.fillRect(0, height - 34 * scaleY, width, 34 * scaleY);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 4: EMERALD LANTERN GARDEN | EXPLORATORY (${worldW}×${worldH} FT) | NORTH PORTAL: ${Math.round(distToNorth)} FT AHEAD | FACING ${state.direction.toUpperCase()}`,
    20 * scaleX,
    height - 13 * scaleY
  );
}
