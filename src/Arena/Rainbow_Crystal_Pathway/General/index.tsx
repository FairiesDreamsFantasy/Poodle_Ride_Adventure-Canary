/**
 * src/Arena/Rainbow_Crystal_Pathway/General/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * World 1, Level 1 (Canary Rearranged Lineup): Rainbow Crystal Pathway
 *
 * Vibrant fantasy path-based 3-lane crystal cobblestone course (9,000 ft)
 * featuring prismatic rainbow sky ribbons, rose-gold & amethyst crystal arches,
 * floating fairy lanterns, and a shimmering Goal Gate leading to Level 2.
 * Strictly relies on pure Procedural Canvas graphics on the Free Tier.
 */

import { GameState } from '@/src/System/Engine/Core/Types';
import {
  CourseGraphEngine,
  clampLaneIndex,
  laneToNumber,
} from '@/src/System/Engine/Computer_Science/Course_Graph';

export const RAINBOW_CRYSTAL_PATHWAY_META = {
  areaId: 'Rainbow_Crystal_Pathway' as const,
  name: 'Rainbow Crystal Pathway',
  arenaStyle: 'path-based' as const,
  lengthFeet: 9000,
  widthFeet: 15,
  surface: 'CrystalCobble' as const,
  primaryColor: '#7C4DFF',
  accentColor: '#FF4081',
  theme: 'fantasy_rainbow_crystal',
};

const PRISM_RIBBON_COLORS = [
  '#FF4D6D',
  '#FF9E00',
  '#FFD60A',
  '#06D6A0',
  '#00BBF9',
  '#9B5DE5',
];

export function drawRainbowCrystalPathway(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const s = Math.max(0, state.pathDistanceFeet ?? 0);
  const bounds = CourseGraphEngine.getZoneBounds('Rainbow_Crystal_Pathway');
  const totalLen = bounds.lengthFeet || RAINBOW_CRYSTAL_PATHWAY_META.lengthFeet;
  const clampedLane = clampLaneIndex(state.currentLane ?? 0);
  const laneNumber = laneToNumber(clampedLane);
  const pose = CourseGraphEngine.evaluatePointAtArcLength('Rainbow_Crystal_Pathway', s, clampedLane);
  const progressRatio = totalLen > 0 ? Math.max(0, Math.min(1, s / totalLen)) : 0;

  // 1. Vibrant Fantasy Twilight-to-Prism Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 150 * scaleY);
  skyGrad.addColorStop(0, '#3A0CA3');
  skyGrad.addColorStop(0.55, '#7209B7');
  skyGrad.addColorStop(1, '#F72585');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, 150 * scaleY);

  // Flowing Rainbow Sky Ribbons
  for (let r = 0; r < PRISM_RIBBON_COLORS.length; r++) {
    ctx.strokeStyle = `${PRISM_RIBBON_COLORS[r]}AA`;
    ctx.lineWidth = Math.max(2, 5 * scaleY);
    ctx.beginPath();
    for (let x = 0; x <= width; x += 40 * scaleX) {
      const wave = Math.sin(x * 0.008 + time * 0.0018 + r * 0.45) * 14 * scaleY;
      const y = (24 + r * 11) * scaleY + wave;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Shimmering Fairy Meadow Backdrop
  const meadowGrad = ctx.createLinearGradient(0, 150 * scaleY, 0, height);
  meadowGrad.addColorStop(0, '#1B9AAA');
  meadowGrad.addColorStop(0.45, '#06D6A0');
  meadowGrad.addColorStop(1, '#0B525B');
  ctx.fillStyle = meadowGrad;
  ctx.fillRect(0, 150 * scaleY, width, height - 150 * scaleY);

  // Scrolling Crystal Spires & Floating Fairy Lanterns
  const scrollPx = (s * 4.2) % 110;
  for (let i = -1; i < 12; i++) {
    const baseX = (i * 110 - scrollPx) * scaleX;
    const floatY = Math.sin(time * 0.003 + i * 1.1) * 6 * scaleY;

    // Faceted Amethyst / Turquoise Crystal Spire
    ctx.fillStyle = i % 2 === 0 ? '#E0AAFF' : '#72EFDD';
    ctx.beginPath();
    ctx.moveTo(baseX, 92 * scaleY);
    ctx.lineTo(baseX - 15 * scaleX, 156 * scaleY);
    ctx.lineTo(baseX + 15 * scaleX, 156 * scaleY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(baseX, 92 * scaleY);
    ctx.lineTo(baseX - 4 * scaleX, 156 * scaleY);
    ctx.lineTo(baseX + 8 * scaleX, 156 * scaleY);
    ctx.closePath();
    ctx.fill();

    // Floating Golden Fairy Lantern
    const lanternX = baseX + 52 * scaleX;
    const lanternY = 178 * scaleY + floatY;
    ctx.fillStyle = 'rgba(255, 214, 10, 0.30)';
    ctx.beginPath();
    ctx.arc(lanternX, lanternY, 13 * scaleX, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF3B0';
    ctx.beginPath();
    ctx.arc(lanternX, lanternY, 5 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Scientific 3-Lane Prismatic Crystal Cobblestone Path (15 ft wide)
  const pathTopY = 216 * scaleY;
  const pathHeight = 82 * scaleY;
  const pathBottomY = pathTopY + pathHeight;

  const pathGrad = ctx.createLinearGradient(0, pathTopY, 0, pathBottomY);
  pathGrad.addColorStop(0, '#5E60CE');
  pathGrad.addColorStop(0.5, '#7400B8');
  pathGrad.addColorStop(1, '#5390D9');
  ctx.fillStyle = pathGrad;
  ctx.fillRect(0, pathTopY, width, pathHeight);

  // Prismatic Rainbow Tile Curbing
  const tileCount = 30;
  const tileWidth = width / tileCount;
  const borderHeight = 7 * scaleY;
  for (let i = 0; i < tileCount; i++) {
    ctx.fillStyle = PRISM_RIBBON_COLORS[(i + Math.floor(s / 25)) % PRISM_RIBBON_COLORS.length];
    ctx.fillRect(i * tileWidth, pathTopY - borderHeight, tileWidth, borderHeight);
    ctx.fillRect(i * tileWidth, pathBottomY, tileWidth, borderHeight);
  }

  // Luminous 3-Lane Dividers
  const laneCount = 3;
  const laneHeight = pathHeight / laneCount;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 2;
  ctx.setLineDash([18 * scaleX, 14 * scaleX]);
  ctx.lineDashOffset = -(s * 3.5) % 32;
  for (let i = 1; i < laneCount; i++) {
    ctx.beginPath();
    ctx.moveTo(0, pathTopY + i * laneHeight);
    ctx.lineTo(width, pathTopY + i * laneHeight);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // 3. Goal Gate Approach Visual
  if (s >= bounds.goalZoneStart) {
    const goalFrac = Math.min(1, (s - bounds.goalZoneStart) / Math.max(1, totalLen - bounds.goalZoneStart));
    const gateX = (920 - goalFrac * 680) * scaleX;
    ctx.fillStyle = '#FFD60A';
    ctx.fillRect(gateX, pathTopY - 58 * scaleY, 14 * scaleX, pathHeight + 64 * scaleY);
    ctx.fillStyle = '#FF4D6D';
    for (let r = 0; r < 6; r++) {
      ctx.fillRect(gateX + (r % 2 === 0 ? 0 : 7 * scaleX), pathTopY + r * (pathHeight / 6), 7 * scaleX, pathHeight / 6);
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('CRYSTAL GOAL GATE -> LEVEL 2', gateX + 7 * scaleX, pathTopY - 64 * scaleY);
  }

  // Active Lane Marker
  const activeLaneY = pathTopY + (laneNumber - 0.5) * laneHeight;
  ctx.fillStyle = '#FFD60A';
  ctx.beginPath();
  ctx.arc(82 * scaleX, activeLaneY, 7 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  // Arc-Distance Progress Strip
  const barX = 20 * scaleX;
  const barY = 350 * scaleY;
  const barW = 960 * scaleX;
  const barH = 6 * scaleY;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(barX, barY, barW, barH);
  const progressGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
  progressGrad.addColorStop(0, '#FF4D6D');
  progressGrad.addColorStop(0.5, '#FFD60A');
  progressGrad.addColorStop(1, '#06D6A0');
  ctx.fillStyle = progressGrad;
  ctx.fillRect(barX, barY, barW * progressRatio, barH);

  // Course Banner
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 1: RAINBOW CRYSTAL PATHWAY | ${Math.round(s)} / ${totalLen} FT (${Math.round(progressRatio * 100)}%) | ${pose.direction.toUpperCase()} (${Math.round(pose.bearingDeg)}°) | LANE ${laneNumber}/3`,
    20 * scaleX,
    384 * scaleY
  );
}
