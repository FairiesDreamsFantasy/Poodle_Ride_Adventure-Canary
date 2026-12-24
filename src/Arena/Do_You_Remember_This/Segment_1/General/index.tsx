import { GameState } from '@/src/System/Engine/Core/Types';
import { CourseGraphEngine } from '@/src/System/Engine/Computer_Science/Course_Graph';
import { drawArenaStart } from '@/src/Arena/Do_You_Remember_This/Segment_1/Start';
import { drawArenaPath } from '@/src/Arena/Do_You_Remember_This/Segment_1/Path';
import { drawArenaGoal } from '@/src/Arena/Do_You_Remember_This/Segment_1/Goal';

export interface Segment1Props {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  state: GameState;
  time: number;
}

export function drawSegment1(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number): void {
  const bounds = CourseGraphEngine.getZoneBounds('Do_You_Remember_This');
  const startZoneLength = bounds?.startZoneLength ?? 750;
  const goalZoneStart = bounds?.goalZoneStart ?? 14250;
  const s = state.pathDistanceFeet ?? ((state as any).x ?? state.poodleX ?? state.gridX ?? 0);

  if (s < startZoneLength) {
    drawArenaStart(ctx, width, height, state, time);
  } else if (s >= goalZoneStart) {
    drawArenaGoal(ctx, width, height, state, time);
  } else {
    drawArenaPath(ctx, width, height, state, time);
  }
}
