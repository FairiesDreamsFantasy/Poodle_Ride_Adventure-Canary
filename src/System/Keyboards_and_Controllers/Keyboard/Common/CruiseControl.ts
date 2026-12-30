import { InputContext } from '../../../InputTypes';

export const CRUISE_MIN_PERCENT = -100;
export const CRUISE_MAX_PERCENT = 100;
export const CRUISE_STEP_PERCENT = 5;

function canUseCruiseControl(ctx: InputContext): boolean {
  const state = ctx.gameStateRef?.current ?? ctx.gameState;
  return Boolean(
    state.isPlaying &&
    !state.isInventoryOpen &&
    !state.isPoodleSelectionOpen &&
    !state.isPaused &&
    !state.isStorybookOpen &&
    !state.isRidingToy
  );
}

export function adjustCruiseSpeed(ctx: InputContext, delta: number): boolean {
  if (!canUseCruiseControl(ctx)) return false;

  const liveState = ctx.gameStateRef?.current ?? ctx.gameState;
  const currentTarget = Number.isFinite(liveState.targetSpeed) ? liveState.targetSpeed : 0;
  const nextSpeed = Math.max(CRUISE_MIN_PERCENT, Math.min(CRUISE_MAX_PERCENT, currentTarget + delta));

  if (ctx.gameStateRef?.current) {
    ctx.gameStateRef.current.targetSpeed = nextSpeed;
    if (nextSpeed === 0) {
      ctx.gameStateRef.current.speed = 0;
    }
  }

  ctx.setGameState((prev) => {
    const base = Number.isFinite(prev.targetSpeed) ? prev.targetSpeed : 0;
    const clamped = Math.max(CRUISE_MIN_PERCENT, Math.min(CRUISE_MAX_PERCENT, base + delta));
    return {
      ...prev,
      targetSpeed: clamped,
      ...(clamped === 0 ? { speed: 0 } : {}),
    };
  });

  let msg: string;
  if (nextSpeed === 0) {
    msg = 'Cruise control off. Target speed reset to 0 percent.';
  } else if (nextSpeed > 0) {
    msg = `Target speed ${delta >= 0 ? 'increased' : 'decreased'} to ${nextSpeed} percent forward.`;
  } else {
    msg = `Target speed ${delta >= 0 ? 'increased' : 'decreased'} to ${Math.abs(nextSpeed)} percent reverse.`;
  }

  ctx.speak(msg, 'EN_US');
  ctx.announceToScreenReader(msg);
  return true;
}

export function stopCruiseControl(ctx: InputContext): boolean {
  if (!canUseCruiseControl(ctx)) return false;

  if (ctx.gameStateRef?.current) {
    ctx.gameStateRef.current.targetSpeed = 0;
    ctx.gameStateRef.current.speed = 0;
  }

  ctx.setGameState((prev) => ({
    ...prev,
    targetSpeed: 0,
    speed: 0,
  }));

  const msg = 'Cruise control stopped. Target speed set to 0 percent.';
  ctx.speak(msg, 'EN_US');
  ctx.announceToScreenReader(msg);
  return true;
}
