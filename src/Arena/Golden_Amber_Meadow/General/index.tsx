import { GameState } from '@/src/System/Engine/Core/Types';

export const GOLDEN_AMBER_MEADOW_META = {
  areaId: 'Golden_Amber_Meadow' as const,
  name: 'Golden Amber Meadow',
  arenaStyle: 'exploratory' as const,
  widthFeet: 1250,
  heightFeet: 1250,
  northGateWidthFeet: 96,
  surface: 'Grass' as const,
  primaryColor: '#F9A825',
  accentColor: '#66BB6A',
  theme: 'fantasy_golden_meadow',
};

const WILDFLOWER_COLORS = ['#FFF176', '#FF8A65', '#F06292', '#81D4FA', '#FFFFFF'];

export function drawGoldenAmberMeadow(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: GameState,
  time: number
): void {
  const scaleX = width / 1000;
  const scaleY = height / 400;
  const horizonY = 166 * scaleY;
  const worldW = GOLDEN_AMBER_MEADOW_META.widthFeet;
  const worldH = GOLDEN_AMBER_MEADOW_META.heightFeet;

  // Golden Hour Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#42A5F5');
  skyGrad.addColorStop(0.55, '#FFD54F');
  skyGrad.addColorStop(1, '#FFF8E1');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, horizonY);

  // Rolling Amber & Green Meadow Terrain
  const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
  groundGrad.addColorStop(0, '#C5E1A5');
  groundGrad.addColorStop(0.45, '#FBC02D');
  groundGrad.addColorStop(1, '#558B2F');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, horizonY, width, height - horizonY);

  // Horizon Oak Silhouettes
  const sway = Math.sin(time * 0.0018) * 3.5 * scaleX;
  for (let i = 0; i < 9; i++) {
    const ox = (60 + i * 112) * scaleX;
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(ox - 5 * scaleX, horizonY - 20 * scaleY, 10 * scaleX, 24 * scaleY);
    ctx.fillStyle = i % 2 === 0 ? '#7CB342' : '#F9A825';
    ctx.beginPath();
    ctx.ellipse(ox + sway * 0.6, horizonY - 28 * scaleY, 32 * scaleX, 20 * scaleY, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wildflower Clusters & Floating Golden Pollen
  for (let f = 0; f < 22; f++) {
    const fx = ((f * 49 + 25) % 960) * scaleX;
    const fy = (195 + (f % 5) * 28) * scaleY;
    ctx.fillStyle = WILDFLOWER_COLORS[f % WILDFLOWER_COLORS.length];
    ctx.beginPath();
    ctx.arc(fx, fy, 4 * scaleX, 0, Math.PI * 2);
    ctx.fill();

    if (f % 2 === 0) {
      const py = (70 + (f % 4) * 32) * scaleY + Math.sin(time * 0.003 + f) * 8 * scaleY;
      ctx.fillStyle = 'rgba(255, 241, 118, 0.72)';
      ctx.beginPath();
      ctx.arc(fx + Math.cos(time * 0.0015 + f) * 6 * scaleX, py, 2.5 * scaleX, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // North Return Gate Beacon -> Selector House (Grand Finale Loop)
  const distToNorth = Math.max(0, worldH - state.gridY);
  const proximity = 1 - Math.min(1, distToNorth / worldH);
  const gateW = (96 + proximity * 124) * scaleX;
  const gateH = (64 + proximity * 56) * scaleY;
  const gateCenterX = width * 0.5 - ((state.gridX - worldW / 2) / worldW) * 260 * scaleX;

  ctx.save();
  ctx.strokeStyle = '#FFD54F';
  ctx.lineWidth = 5;
  ctx.strokeRect(gateCenterX - gateW / 2, horizonY - gateH + 12 * scaleY, gateW, gateH);
  ctx.fillStyle = `rgba(255, 235, 59, ${(0.24 + Math.sin(time * 0.004) * 0.1).toFixed(2)})`;
  ctx.fillRect(gateCenterX - gateW / 2 + 3, horizonY - gateH + 15 * scaleY, gateW - 6, gateH - 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('MEADOW GRAND PORTAL -> SELECTOR HOUSE', gateCenterX, horizonY - gateH + 4 * scaleY);
  ctx.restore();

  ctx.fillStyle = 'rgba(66, 46, 0, 0.72)';
  ctx.fillRect(0, height - 34 * scaleY, width, 34 * scaleY);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold ${Math.max(10, Math.floor(11 * scaleX))}px sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    `WORLD 1 LEVEL 28: GOLDEN AMBER MEADOW | EXPLORATORY (${worldW}×${worldH} FT) | NORTH PORTAL: ${Math.round(distToNorth)} FT AHEAD | FACING ${state.direction.toUpperCase()}`,
    20 * scaleX,
    height - 13 * scaleY
  );
}
