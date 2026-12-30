import { InputContext, InputHandlerResult } from '../InputTypes';
import { 
  handleCedellaJoystick, 
  handleCedellaMovement, 
  handleArdenDenisMovement,
  handleStandardMovement 
} from '../Keyboards_and_Controllers';
import { MOVE_COOLDOWN } from '../AI/In-Game/Logic/GameLogic';

export const handleMovementInput = (ctx: InputContext, lastReactUpdateTime: number): InputHandlerResult => {
  const { gameState, time, keysPressed, moveForward, rotate, announceToScreenReader } = ctx;
  let finalResults: InputHandlerResult = {};

  // 1. Handle Emulated Joystick (Smooth Rotation)
  if (gameState.keyboardLayout === 'Cedella' && !gameState.isAutomated) {
    const joystickResults = handleCedellaJoystick(ctx, lastReactUpdateTime);
    finalResults = { ...finalResults, ...joystickResults };
  }

  // 2. Handle Movement Logic (Manual movement uses MOVE_COOLDOWN; active cruise scales monotonically from 5% to 100%)
  const hasManualMoveKey =
    keysPressed.has('ArrowUp') ||
    keysPressed.has('ArrowDown') ||
    (gameState.keyboardLayout === 'Arden Denis' && (keysPressed.has('KeyW') || keysPressed.has('KeyS'))) ||
    (gameState.keyboardLayout === 'Cedella' &&
      (keysPressed.has('Numpad8') ||
        keysPressed.has('Numpad2') ||
        keysPressed.has('Numpad7') ||
        keysPressed.has('Numpad9') ||
        keysPressed.has('Numpad1') ||
        keysPressed.has('Numpad3')));

  let cooldown = MOVE_COOLDOWN;
  if (!hasManualMoveKey && gameState.targetSpeed !== 0) {
    const intensity = Math.min(1, Math.abs(gameState.targetSpeed) / 100);
    if (gameState.targetSpeed > 0) {
      cooldown = Math.max(200, Math.round(900 - intensity * 700));
    } else {
      cooldown = Math.max(260, Math.round(950 - intensity * 690));
    }
  }

  const canMove = !ctx.lastMoveTime || (time - ctx.lastMoveTime > cooldown);
  if (canMove && !gameState.isAutomated) {
    let movementResults: InputHandlerResult = {};
    
    if (gameState.keyboardLayout === 'Cedella') {
      movementResults = handleCedellaMovement(ctx);
    } else if (gameState.keyboardLayout === 'Arden Denis') {
      movementResults = handleArdenDenisMovement(ctx);
    } else {
      movementResults = handleStandardMovement(ctx);
    }
    
    finalResults = { ...finalResults, ...movementResults };
  }

  return finalResults;
};

export * from './General';
