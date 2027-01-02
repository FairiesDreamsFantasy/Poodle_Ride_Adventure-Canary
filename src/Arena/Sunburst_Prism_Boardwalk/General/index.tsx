import { GameState } from '@/src/System/Engine/Core/Types';
import {
  CourseGraphEngine,
  clampLaneIndex,
  laneToNumber,
} from '@/src/System/Engine/Computer_Science/Course_Graph';

export const SUNBURST_PRISM_BOARDWALK_META = {
  areaId: 'Sunburst_Prism_Boardwalk' as const,
  name: 'Sunburst Prism Boardwalk',
  arenaStyle: 'path-based' as const,
  lengthFeet: 10000,
  widthFeet: 15,
  surface: 'Hardwood' as const,
  primaryColor: '#FF7043',
  accentColor: '#FFD54F',
  theme: 'fantasy_sunburst_boardwalk',
};

const SUNBURST_COLORS = ['#FF595E', '#FF924C', '#FFCA3A', '#4CC9F0', '#06D6A0'];

export function drawSunburstPrismBoardwalk(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;

  const s = Math.max(0, state.pathDistanceFeet ?? 0);
  const bounds = CourseGraphEngine.getZoneBounds('Sunburst_Prism_Boardwalk');
  const totalLen = bounds.lengthFeet || SUNBURST_PRISM_BOARDWALK_META.lengthFeet;
  const clampedLane = clampLaneIndex(state.currentLane ?? 0);
  const laneNumber = laneToNumber(clampedLane);
  const pose = CourseGraphEngine.evaluatePointAtArcLength('Sunburst_Prism_Boardwalk', s, clampedLane);
  const progressRatio = totalLen > 0 ? Math.max(0, Math.min(1, s / totalLen)) : 0;

  // Sunlit coral-to-gold coastal sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 155 * scaleY);
  skyGrad.addColorStop(0, '#0096C7');
  skyGrad.addColorStop(0.55, '#FF9E00');
  skyGrad.addColorStop(1, '#FF595E');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, 155 * scaleY);

  // Radiant Sun Disc
  const sunX = 760 * scaleX;
  const sunY = 92 * scaleY;
  const pulse = 1 + Math.sin(time * 0.002) * 0.05;
  ctx.fillStyle = 'rgba(255, 224, 102, 0.35)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 54 * scaleX * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 32 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  // Turquoise ocean backdrop with animated shimmer waves
  const seaGrad = ctx.createLinearGradient(0, 155 * scaleY, 0, height);
  seaGrad.addColorStop(0, '#00B4D8');
  seaGrad.addColorStop(0.5, '#0077B6');
  seaGrad.addColorStop(1, '#023E8A');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 155 * scaleY, width, height - 155 * scaleY);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = Math.max(1.5, 2.5 * scaleY);
  for (let w = 0; w < 5; w++) {
    const wy = (168 + w * 14) * scaleY;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 50 * scaleX) {
      const dy = Math.sin(x * 0.015 + time * 0.003 + w * 0.9) * 3.5 * scaleY;
      if (x === 0) ctx.moveTo(x, wy + dy);
      else ctx.lineTo(x, wy + dy);
    }
    ctx.stroke();
  }

  // Scrolling Coral Arch Posts & Prism Pennants
  const scrollPx = (s * 4.4) % 120;
  for (let i = -1; i < 11; i++) {
    const baseX = (i * 120 - scrollPx) * scaleX;
    ctx.fillStyle = '#FF7043';
    ctx.fillRect(baseX, 148 * scaleY, 8 * scaleX, 68 * scaleY);
    ctx.fillStyle = SUNBURST_COLORS[Math.abs(i) % SUNBURST_COLORS.length];
    ctx.beginPath();
    ctx.arc(baseX + 4 * scaleX, 146 * scaleY, 7 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3-Lane Teak Prism Boardwalk Deck
  const pathTopY = 216 * scaleY;
  const pathHeight = 82 * scaleY;
  const pathBottomY = pathTopY + pathHeight;

  const deckGrad = ctx.createLinearGradient(0, pathTopY, 0, pathBottomY);
  deckGrad.addColorStop(0, '#D4A373');
  deckGrad.addColorStop(0.5, '#BC6C25');
  deckGrad.addColorStop(1, '#DDA15E');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, pathTopY, width, pathHeight);

  // Rainbow Boardwalk Curbing
  const tileCount = 30;
  const tileWidth = width / tileCount;
  const borderHeight = 7 * scaleY;
  for (let i = 0; i < tileCount; i++) {
    ctx.fillStyle = SUNBURST_COLORS[(i + Math.floor(s / 24)) % SUNBURST_COLORS.length];
    ctx.fillRect(i * tileWidth, pathTopY - borderHeight, tileWidth, borderHeight);
    ctx.fillRect(i * tileWidth, pathBottomY, tileWidth, borderHeight);
  }

  // 3-Lane Dividers
  const laneCount = 3;
  const laneHeight = pathHeight / laneCount;
  ctx.strokeStyle = 'rgba(255, 250, 220, 0.8)';
  ctx.lineWidth = 2;
  ctx.setLineDash([18 * scaleX, 14 * scaleX]);
  ctx.lineDashOffset = -(s * 3.6) % 32;
  for (let i = 1; i < laneCount; i++) {
    ctx.beginPath();
    ctx.moveTo(0, pathTopY + i * laneHeight);
    ctx.lineTo(width, pathTopY + i * laneHeight);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Goal Gate Visual
  if (s >= bounds.goalZoneStart) {
    const goalFrac = Math.min(1, (s - bounds.goalZoneStart) / Math.max(1, totalLen - bounds.goalZoneStart));
    const gateX = (920 - goalFrac * 680) * scaleX;
    ctx.fillStyle = '#FFD54F';
    ctx.fillRect(gateX, pathTopY - 58 * scaleY, 14 * scaleX, pathHeight + 64 * scaleY);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('SUNBURST GOAL GATE -> LEVEL 26', gateX + 7 * scaleX, pathTopY - 64 * scaleY);
  }

  // Active Lane Marker
  const activeLaneY = pathTopY + (laneNumber - 0.5) * laneHeight;
  ctx.fillStyle = '#FFF3B0';
  ctx.beginPath();
  ctx.arc(82 * scaleX, activeLaneY, 7 * scaleX, 0, Math.PI * 2);
  ctx.fill();

  // Progress Strip & Banner
  const barX = 20 * scaleX;
  const barY = 350 * scaleY;
  const barW = 960 * scaleX;
  const barH = 6 * scaleY;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = '#FFD54F';
  ctx.fillRect(barX, barY, barW * progressRatio, barH);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 25: SUNBURST PRISM BOARDWALK | ${Math.round(s)} / ${totalLen} FT (${Math.round(progressRatio * 100)}%) | ${pose.direction.toUpperCase()} (${Math.round(pose.bearingDeg)}°) | LANE ${laneNumber}/3`,
    20 * scaleX,
    384 * scaleY
  );
}
