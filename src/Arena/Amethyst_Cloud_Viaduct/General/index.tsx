import { GameState } from '@/src/System/Engine/Core/Types';
import {
  CourseGraphEngine,
  clampLaneIndex,
  laneToNumber,
} from '@/src/System/Engine/Computer_Science/Course_Graph';

export const AMETHYST_CLOUD_VIADUCT_META = {
  areaId: 'Amethyst_Cloud_Viaduct' as const,
  name: 'Amethyst Cloud Viaduct',
  arenaStyle: 'path-based' as const,
  lengthFeet: 10500,
  widthFeet: 15,
  surface: 'Stone' as const,
  primaryColor: '#7B2CBF',
  accentColor: '#E0AAFF',
  theme: 'fantasy_amethyst_viaduct',
};

const AMETHYST_TRIM = ['#C77DFF', '#9D4EDD', '#7B2CBF', '#48CAE4', '#F72585'];

export function drawAmethystCloudViaduct(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;

  const s = Math.max(0, state.pathDistanceFeet ?? 0);
  const bounds = CourseGraphEngine.getZoneBounds('Amethyst_Cloud_Viaduct');
  const totalLen = bounds.lengthFeet || AMETHYST_CLOUD_VIADUCT_META.lengthFeet;
  const clampedLane = clampLaneIndex(state.currentLane ?? 0);
  const laneNumber = laneToNumber(clampedLane);
  const pose = CourseGraphEngine.evaluatePointAtArcLength('Amethyst_Cloud_Viaduct', s, clampedLane);
  const progressRatio = totalLen > 0 ? Math.max(0, Math.min(1, s / totalLen)) : 0;

  // Violet Twilight Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 165 * scaleY);
  skyGrad.addColorStop(0, '#10002B');
  skyGrad.addColorStop(0.55, '#3C096C');
  skyGrad.addColorStop(1, '#9D4EDD');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, 165 * scaleY);

  // Crescent Moon & Starfield
  ctx.fillStyle = '#F8F9FA';
  for (let i = 0; i < 28; i++) {
    const sx = ((i * 127 + 29) % 980) * scaleX;
    const sy = ((i * 61 + 19) % 125) * scaleY;
    const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.002 + i * 0.7));
    ctx.globalAlpha = twinkle;
    ctx.beginPath();
    ctx.arc(sx, sy, (1.6 + (i % 3) * 0.7) * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath();
  ctx.arc(820 * scaleX, 66 * scaleY, 26 * scaleX, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#240046';
  ctx.beginPath();
  ctx.arc(832 * scaleX, 60 * scaleY, 23 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  // Soft Lavender Cloud Sea
  const cloudGrad = ctx.createLinearGradient(0, 165 * scaleY, 0, height);
  cloudGrad.addColorStop(0, '#E0AAFF');
  cloudGrad.addColorStop(0.45, '#9D4EDD');
  cloudGrad.addColorStop(1, '#240046');
  ctx.fillStyle = cloudGrad;
  ctx.fillRect(0, 165 * scaleY, width, height - 165 * scaleY);

  // Scrolling Viaduct Arches & Floating Amethyst Lanterns
  const scrollPx = (s * 4.3) % 140;
  for (let i = -1; i < 10; i++) {
    const baseX = (i * 140 - scrollPx) * scaleX;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(baseX + 55 * scaleX, 186 * scaleY, 50 * scaleX, 18 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#E0AAFF';
    ctx.lineWidth = Math.max(2, 3 * scaleX);
    ctx.beginPath();
    ctx.arc(baseX + 20 * scaleX, 212 * scaleY, 28 * scaleX, Math.PI, 0);
    ctx.stroke();

    const floatY = Math.sin(time * 0.0028 + i) * 5 * scaleY;
    ctx.fillStyle = 'rgba(224, 170, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(baseX + 20 * scaleX, 152 * scaleY + floatY, 12 * scaleX, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(baseX + 20 * scaleX, 152 * scaleY + floatY, 4.5 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3-Lane Amethyst Stone Viaduct Deck
  const pathTopY = 216 * scaleY;
  const pathHeight = 82 * scaleY;
  const pathBottomY = pathTopY + pathHeight;

  const deckGrad = ctx.createLinearGradient(0, pathTopY, 0, pathBottomY);
  deckGrad.addColorStop(0, '#5A189A');
  deckGrad.addColorStop(0.5, '#3C096C');
  deckGrad.addColorStop(1, '#7B2CBF');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, pathTopY, width, pathHeight);

  // Trim Curbing
  const tileCount = 28;
  const tileWidth = width / tileCount;
  const borderHeight = 7 * scaleY;
  for (let i = 0; i < tileCount; i++) {
    ctx.fillStyle = AMETHYST_TRIM[(i + Math.floor(s / 28)) % AMETHYST_TRIM.length];
    ctx.fillRect(i * tileWidth, pathTopY - borderHeight, tileWidth, borderHeight);
    ctx.fillRect(i * tileWidth, pathBottomY, tileWidth, borderHeight);
  }

  // 3-Lane Dividers
  const laneCount = 3;
  const laneHeight = pathHeight / laneCount;
  ctx.strokeStyle = 'rgba(224, 170, 255, 0.85)';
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

  if (s >= bounds.goalZoneStart) {
    const goalFrac = Math.min(1, (s - bounds.goalZoneStart) / Math.max(1, totalLen - bounds.goalZoneStart));
    const gateX = (920 - goalFrac * 680) * scaleX;
    ctx.fillStyle = '#E0AAFF';
    ctx.fillRect(gateX, pathTopY - 58 * scaleY, 14 * scaleX, pathHeight + 64 * scaleY);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('AMETHYST GOAL GATE -> LEVEL 28', gateX + 7 * scaleX, pathTopY - 64 * scaleY);
  }

  const activeLaneY = pathTopY + (laneNumber - 0.5) * laneHeight;
  ctx.fillStyle = '#E0AAFF';
  ctx.beginPath();
  ctx.arc(82 * scaleX, activeLaneY, 7 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  const barX = 20 * scaleX;
  const barY = 350 * scaleY;
  const barW = 960 * scaleX;
  const barH = 6 * scaleY;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = '#E0AAFF';
  ctx.fillRect(barX, barY, barW * progressRatio, barH);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 27: AMETHYST CLOUD VIADUCT | ${Math.round(s)} / ${totalLen} FT (${Math.round(progressRatio * 100)}%) | ${pose.direction.toUpperCase()} (${Math.round(pose.bearingDeg)}°) | LANE ${laneNumber}/3`,
    20 * scaleX,
    384 * scaleY
  );
}
