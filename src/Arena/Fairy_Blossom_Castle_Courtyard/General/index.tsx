/**
 * src/Arena/Fairy_Blossom_Castle_Courtyard/General/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * World 1, Level 2 (Canary Rearranged Lineup): Fairy Blossom Castle Courtyard
 *
 * Exploratory 1,000 × 1,000 ft colorful fairytale castle courtyard featuring
 * pastel-gold turrets, stained-glass rose arches, magenta & turquoise blossom beds,
 * an animated starlight courtyard fountain, and a North Portal Gate to Level 3.
 */

import { GameState } from '@/src/System/Engine/Core/Types';

export const FAIRY_BLOSSOM_CASTLE_META = {
  areaId: 'Fairy_Blossom_Castle_Courtyard' as const,
  name: 'Fairy Blossom Castle Courtyard',
  arenaStyle: 'exploratory' as const,
  widthFeet: 1000,
  heightFeet: 1000,
  northGateWidthFeet: 96,
  surface: 'CastleMarble' as const,
  primaryColor: '#F3E5F5',
  accentColor: '#FF4081',
  theme: 'fantasy_castle_courtyard',
};

export function drawFairyBlossomCastleCourtyard(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const horizonY = 166 * scaleY;
  const worldW = FAIRY_BLOSSOM_CASTLE_META.widthFeet;
  const worldH = FAIRY_BLOSSOM_CASTLE_META.heightFeet;

  // 1. Fairytale Rose-Gold & Sky-Blue Castle Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#4CC9F0');
  skyGrad.addColorStop(0.55, '#B5179E');
  skyGrad.addColorStop(1, '#FFD6E0');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Pastel Castle Turrets & Pennants along the skyline
  const turretXs = [85, 220, 355, 645, 780, 915];
  const turretColors = ['#FF85A1', '#72EFDD', '#FFD166', '#C77DFF', '#4CC9F0', '#FF99C8'];
  for (let i = 0; i < turretXs.length; i++) {
    const tx = turretXs[i] * scaleX;
    const tHeight = (62 + (i % 2) * 24) * scaleY;
    // Tower body
    ctx.fillStyle = '#FFF0F5';
    ctx.fillRect(tx - 18 * scaleX, horizonY - tHeight, 36 * scaleX, tHeight);
    // Spire roof
    ctx.fillStyle = turretColors[i];
    ctx.beginPath();
    ctx.moveTo(tx, horizonY - tHeight - 30 * scaleY);
    ctx.lineTo(tx - 24 * scaleX, horizonY - tHeight);
    ctx.lineTo(tx + 24 * scaleX, horizonY - tHeight);
    ctx.closePath();
    ctx.fill();
    // Fluttering Banner
    const flutter = Math.sin(time * 0.005 + i) * 5 * scaleX;
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(tx, horizonY - tHeight - 30 * scaleY);
    ctx.lineTo(tx + 18 * scaleX + flutter, horizonY - tHeight - 24 * scaleY);
    ctx.lineTo(tx, horizonY - tHeight - 18 * scaleY);
    ctx.closePath();
    ctx.fill();
    // Stained-glass arch window
    ctx.fillStyle = '#48CAE4';
    ctx.beginPath();
    ctx.arc(tx, horizonY - tHeight * 0.52, 6 * scaleX, Math.PI, 0);
    ctx.lineTo(tx + 6 * scaleX, horizonY - tHeight * 0.35);
    ctx.lineTo(tx - 6 * scaleX, horizonY - tHeight * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Iridescent Castle Marble Courtyard Ground
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  floorGrad.addColorStop(0, '#E0BBE4');
  floorGrad.addColorStop(0.5, '#D291BC');
  floorGrad.addColorStop(1, '#957DAD');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Perspective Marble Tile Grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 1.2;
  const rotOffset = (((state.rotation ?? 0) % 360) / 360) * 120 * scaleX;
  for (let i = -2; i <= 10; i++) {
    const topX = width * 0.5 + (i - 4) * 55 * scaleX - rotOffset * 0.3;
    const botX = width * 0.5 + (i - 4) * 165 * scaleX - rotOffset;
    ctx.beginPath();
    ctx.moveTo(topX, horizonY);
    ctx.lineTo(botX, height);
    ctx.stroke();
  }
  for (let r = 1; r <= 6; r++) {
    const y = horizonY + ((height - horizonY) * (r * r)) / 36;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Magenta & Turquoise Fairy Blossom Beds
  const sway = Math.sin(time * 0.0026) * 3 * scaleX;
  for (let i = 0; i < 8; i++) {
    const bx = (72 + i * 124) * scaleX;
    ctx.fillStyle = '#06D6A0';
    ctx.beginPath();
    ctx.ellipse(bx + sway * 0.5, horizonY + 14 * scaleY, 26 * scaleX, 14 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? '#FF4D6D' : '#FFD166';
    ctx.beginPath();
    ctx.arc(bx - 7 * scaleX + sway, horizonY + 7 * scaleY, 5 * scaleX, 0, Math.PI * 2);
    ctx.arc(bx + 8 * scaleX + sway, horizonY + 10 * scaleY, 4.5 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // Animated Starlight Courtyard Fountain
  const ripple = 1 + Math.sin(time * 0.004) * 0.12;
  ctx.fillStyle = 'rgba(72, 202, 228, 0.45)';
  ctx.beginPath();
  ctx.ellipse(width * 0.5, horizonY + 76 * scaleY, 76 * scaleX * ripple, 18 * scaleY * ripple, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFF3B0';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 3. North Portal Gate Beacon -> Level 3
  const distToNorth = Math.max(0, worldH - state.gridY);
  const proximity = 1 - Math.min(1, distToNorth / worldH);
  const gateW = (96 + proximity * 124) * scaleX;
  const gateH = (64 + proximity * 56) * scaleY;
  const gateCenterX = width * 0.5 - ((state.gridX - worldW / 2) / worldW) * 260 * scaleX;

  ctx.save();
  ctx.strokeStyle = '#FFD166';
  ctx.lineWidth = 5;
  ctx.strokeRect(gateCenterX - gateW / 2, horizonY - gateH + 12 * scaleY, gateW, gateH);
  const pulse = 0.30 + Math.sin(time * 0.0045) * 0.12;
  ctx.fillStyle = `rgba(255, 112, 166, ${pulse.toFixed(2)})`;
  ctx.fillRect(gateCenterX - gateW / 2 + 3, horizonY - gateH + 15 * scaleY, gateW - 6, gateH - 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('CASTLE NORTH PORTAL -> LEVEL 3', gateCenterX, horizonY - gateH + 4 * scaleY);
  ctx.restore();

  // Exploratory Arena Banner
  ctx.fillStyle = 'rgba(35, 10, 52, 0.70)';
  ctx.fillRect(0, height - 34 * scaleY, width, 34 * scaleY);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 2: FAIRY BLOSSOM CASTLE COURTYARD | EXPLORATORY (${worldW}×${worldH} FT) | NORTH PORTAL: ${Math.round(distToNorth)} FT AHEAD | FACING ${state.direction.toUpperCase()}`,
    20 * scaleX,
    height - 13 * scaleY
  );
}
