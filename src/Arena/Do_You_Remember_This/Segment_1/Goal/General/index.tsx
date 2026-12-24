import { GameState } from '@/src/System/Engine/Core/Types';
import { CourseGraphEngine } from '@/src/System/Engine/Computer_Science/Course_Graph';

export interface ArenaGoalProps {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  state: GameState;
  time: number;
}

export function drawArenaGoal(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, _time: number): void {
  const scaleX = width / 500;
  const scaleY = height / 500;
  const totalLen = CourseGraphEngine.getTrackLengthFeet('Do_You_Remember_This') ?? 15000;
  const currentS = Math.min(totalLen, Math.max(0, Math.round(state.pathDistanceFeet ?? 0)));
  const remainingFeet = Math.max(0, totalLen - currentS);

  // 750ft Goal Buffer Zone
  ctx.fillStyle = '#1A237E'; // Deep blue celebration courtyard
  ctx.fillRect(0, 0, width, height);

  // Checkered Goal Finish Banner
  const checkW = 20 * scaleX;
  for (let x = 0; x < width; x += checkW) {
    for (let y = 100 * scaleY; y < 140 * scaleY; y += checkW) {
      const isWhite = ((Math.floor(x / checkW) + Math.floor(y / checkW)) % 2 === 0);
      ctx.fillStyle = isWhite ? '#FFFFFF' : '#000000';
      ctx.fillRect(x, y, checkW, checkW);
    }
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `${Math.max(12, Math.floor(16 * scaleX))}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText("GOAL ZONE - PASS THROUGH GATE FOR LEVEL 2!", 250 * scaleX, 220 * scaleY);
  ctx.font = `${Math.max(10, Math.floor(12 * scaleX))}px sans-serif`;
  ctx.fillStyle = '#FFD54F';
  ctx.fillText(`${currentS.toLocaleString()} / ${totalLen.toLocaleString()} FT (${remainingFeet} FT TO GOAL GATE)`, 250 * scaleX, 250 * scaleY);
}
