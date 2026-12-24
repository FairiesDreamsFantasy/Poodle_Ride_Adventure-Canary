/**
 * src/Arena/Starlight_Ribbon_Causeway/General/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * World 1, Level 3 (Canary Rearranged Lineup): Starlight Ribbon Causeway
 *
 * Vibrant fantasy path-based 3-lane celestial bridge course (9,500 ft)
 * featuring turquoise & coral aurora ribbons, shimmering cloud islands,
 * sapphire & gold festival pennants, and a Goal Gate leading to Level 4.
 */

import { GameState } from '@/src/System/Engine/Core/Types';
import {
  CourseGraphEngine,
  clampLaneIndex,
  laneToNumber,
} from '@/src/System/Engine/Computer_Science/Course_Graph';

export const STARLIGHT_RIBBON_CAUSEWAY_META = {
  areaId: 'Starlight_Ribbon_Causeway' as const,
  name: 'Starlight Ribbon Causeway',
  arenaStyle: 'path-based' as const,
  lengthFeet: 9500,
  widthFeet: 15,
  surface: 'StarlightStone' as const,
  primaryColor: '#1E88E5',
  accentColor: '#FFD166',
  theme: 'fantasy_starlight_causeway',
};

const AURORA_COLORS = ['#00F5D4', '#00BBF9', '#FEE440', '#F15BB5', '#9B5DE5'];

export function drawStarlightRibbonCauseway(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const s = Math.max(0, state.pathDistanceFeet ?? 0);
  const bounds = CourseGraphEngine.getZoneBounds('Starlight_Ribbon_Causeway');
  const totalLen = bounds.lengthFeet || STARLIGHT_RIBBON_CAUSEWAY_META.lengthFeet;
  const clampedLane = clampLaneIndex(state.currentLane ?? 0);
  const laneNumber = laneToNumber(clampedLane);
  const pose = CourseGraphEngine.evaluatePointAtArcLength('Starlight_Ribbon_Causeway', s, clampedLane);
  const progressRatio = totalLen > 0 ? Math.max(0, Math.min(1, s / totalLen)) : 0;

  // 1. Deep Sapphire-to-Turquoise Starlight Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 160 * scaleY);
  skyGrad.addColorStop(0, '#0B1354');
  skyGrad.addColorStop(0.55, '#165BAA');
  skyGrad.addColorStop(1, '#F765A3');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, 160 * scaleY);

  // Twinkling Fantasy Stars
  for (let i = 0; i < 24; i++) {
    const sx = ((i * 137 + 41) % 980) * scaleX;
    const sy = ((i * 53 + 17) % 120) * scaleY;
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.0025 + i));
    ctx.fillStyle = `rgba(255, 250, 210, ${twinkle.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (1.8 + (i % 3) * 0.9) * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing Aurora Ribbons
  for (let a = 0; a < AURORA_COLORS.length; a++) {
    ctx.strokeStyle = `${AURORA_COLORS[a]}99`;
    ctx.lineWidth = Math.max(2, 4 * scaleY);
    ctx.beginPath();
    for (let x = 0; x <= width; x += 45 * scaleX) {
      const y = (36 + a * 12) * scaleY + Math.cos(x * 0.007 - time * 0.0016 + a) * 12 * scaleY;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Luminous Cloud-Sea Below the Causeway
  const seaGrad = ctx.createLinearGradient(0, 160 * scaleY, 0, height);
  seaGrad.addColorStop(0, '#A1C4FD');
  seaGrad.addColorStop(0.5, '#C2E9FB');
  seaGrad.addColorStop(1, '#5C6BC0');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 160 * scaleY, width, height - 160 * scaleY);

  // Scrolling Cloud Puffs & Festival Banner Posts
  const scrollPx = (s * 4.5) % 120;
  for (let i = -1; i < 11; i++) {
    const baseX = (i * 120 - scrollPx) * scaleX;
    // Soft Pastel Cloud Puff
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.ellipse(baseX + 30 * scaleX, 178 * scaleY, 38 * scaleX, 15 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Festival Causeway Lamp Pillar + Coral/Gold Pennant
    ctx.fillStyle = '#FFE082';
    ctx.fillRect(baseX, 146 * scaleY, 5 * scaleX, 70 * scaleY);
    const wave = Math.sin(time * 0.005 + i) * 5 * scaleX;
    ctx.fillStyle = i % 2 === 0 ? '#FF595E' : '#00F5D4';
    ctx.beginPath();
    ctx.moveTo(baseX + 5 * scaleX, 148 * scaleY);
    ctx.lineTo(baseX + 26 * scaleX + wave, 156 * scaleY);
    ctx.lineTo(baseX + 5 * scaleX, 164 * scaleY);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Scientific 3-Lane Starlight Bridge Deck (15 ft wide)
  const pathTopY = 216 * scaleY;
  const pathHeight = 82 * scaleY;
  const pathBottomY = pathTopY + pathHeight;

  const deckGrad = ctx.createLinearGradient(0, pathTopY, 0, pathBottomY);
  deckGrad.addColorStop(0, '#0077B6');
  deckGrad.addColorStop(0.5, '#023E8A');
  deckGrad.addColorStop(1, '#0096C7');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, pathTopY, width, pathHeight);

  // Gold & Turquoise Guardrails
  const tileCount = 28;
  const tileWidth = width / tileCount;
  const borderHeight = 7 * scaleY;
  for (let i = 0; i < tileCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#FFD166' : '#00F5D4';
    ctx.fillRect(i * tileWidth, pathTopY - borderHeight, tileWidth, borderHeight);
    ctx.fillRect(i * tileWidth, pathBottomY, tileWidth, borderHeight);
  }

  // Starlight 3-Lane Dividers
  const laneCount = 3;
  const laneHeight = pathHeight / laneCount;
  ctx.strokeStyle = 'rgba(255, 243, 176, 0.85)';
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

  // 3. Goal Gate Approach Visual -> Level 4
  if (s >= bounds.goalZoneStart) {
    const goalFrac = Math.min(1, (s - bounds.goalZoneStart) / Math.max(1, totalLen - bounds.goalZoneStart));
    const gateX = (920 - goalFrac * 680) * scaleX;
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(gateX, pathTopY - 58 * scaleY, 14 * scaleX, pathHeight + 64 * scaleY);
    ctx.fillStyle = '#FFD166';
    for (let r = 0; r < 6; r++) {
      ctx.fillRect(gateX + (r % 2 === 0 ? 0 : 7 * scaleX), pathTopY + r * (pathHeight / 6), 7 * scaleX, pathHeight / 6);
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('STARLIGHT GOAL GATE -> LEVEL 4', gateX + 7 * scaleX, pathTopY - 64 * scaleY);
  }

  // Active Lane Marker
  const activeLaneY = pathTopY + (laneNumber - 0.5) * laneHeight;
  ctx.fillStyle = '#00F5D4';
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
  ctx.fillStyle = '#00F5D4';
  ctx.fillRect(barX, barY, barW * progressRatio, barH);

  // Course Banner
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 3: STARLIGHT RIBBON CAUSEWAY | ${Math.round(s)} / ${totalLen} FT (${Math.round(progressRatio * 100)}%) | ${pose.direction.toUpperCase()} (${Math.round(pose.bearingDeg)}°) | LANE ${laneNumber}/3`,
    20 * scaleX,
    384 * scaleY
  );
}
