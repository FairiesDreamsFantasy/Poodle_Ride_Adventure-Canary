import { GameState } from '@/src/System/Engine/Core/Types';

export const SAPPHIRE_LOTUS_SANCTUARY_META = {
  areaId: 'Sapphire_Lotus_Sanctuary' as const,
  name: 'Sapphire Lotus Sanctuary',
  arenaStyle: 'exploratory' as const,
  widthFeet: 1200,
  heightFeet: 1200,
  northGateWidthFeet: 96,
  surface: 'Marble' as const,
  primaryColor: '#0288D1',
  accentColor: '#F48FB1',
  theme: 'fantasy_sapphire_lotus',
};

export function drawSapphireLotusSanctuary(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const horizonY = 166 * scaleY;
  const worldW = SAPPHIRE_LOTUS_SANCTUARY_META.widthFeet;
  const worldH = SAPPHIRE_LOTUS_SANCTUARY_META.heightFeet;

  // Sapphire Dawn Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#0D47A1');
  skyGrad.addColorStop(0.55, '#1976D2');
  skyGrad.addColorStop(1, '#FCE4EC');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Polished Sapphire Marble Terrace
  const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  groundGrad.addColorStop(0, '#81D4FA');
  groundGrad.addColorStop(0.45, '#0288D1');
  groundGrad.addColorStop(1, '#01579B');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Reflecting Lotus Pond
  const ripple = Math.sin(time * 0.003) * 6 * scaleX;
  ctx.fillStyle = 'rgba(3, 169, 244, 0.55)';
  ctx.beginPath();
  ctx.ellipse(width * 0.5 + ripple * 0.3, horizonY + 90 * scaleY, 240 * scaleX, 34 * scaleY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Floating Pink & Gold Lotus Blossoms
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + time * 0.00025;
    const lx = width * 0.5 + Math.cos(angle) * 160 * scaleX;
    const ly = horizonY + 90 * scaleY + Math.sin(angle) * 20 * scaleY;
    ctx.fillStyle = '#00C853';
    ctx.beginPath();
    ctx.ellipse(lx, ly + 3 * scaleY, 16 * scaleX, 6 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? '#F48FB1' : '#FFE082';
    ctx.beginPath();
    ctx.arc(lx, ly, 7 * scaleX, 0, Math.PI * 2);
    ctx.fill();
  }

  // North Portal Gate Beacon -> Level 27
  const distToNorth = Math.max(0, worldH - state.gridY);
  const proximity = 1 - Math.min(1, distToNorth / worldH);
  const gateW = (96 + proximity * 124) * scaleX;
  const gateH = (64 + proximity * 56) * scaleY;
  const gateCenterX = width * 0.5 - ((state.gridX - worldW / 2) / worldW) * 260 * scaleX;

  ctx.save();
  ctx.strokeStyle = '#F48FB1';
  ctx.lineWidth = 5;
  ctx.strokeRect(gateCenterX - gateW / 2, horizonY - gateH + 12 * scaleY, gateW, gateH);
  ctx.fillStyle = `rgba(129, 212, 250, ${(0.28 + Math.sin(time * 0.004) * 0.1).toFixed(2)})`;
  ctx.fillRect(gateCenterX - gateW / 2 + 3, horizonY - gateH + 15 * scaleY, gateW - 6, gateH - 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('LOTUS NORTH PORTAL -> LEVEL 27', gateCenterX, horizonY - gateH + 4 * scaleY);
  ctx.restore();

  // Exploratory Arena Banner
  ctx.fillStyle = 'rgba(1, 35, 68, 0.72)';
  ctx.fillRect(0, height - 34 * scaleY, width, 34 * scaleY);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 26: SAPPHIRE LOTUS SANCTUARY | EXPLORATORY (${worldW}×${worldH} FT) | NORTH PORTAL: ${Math.round(distToNorth)} FT AHEAD | FACING ${state.direction.toUpperCase()}`,
    20 * scaleX,
    height - 13 * scaleY
  );
}
