// Game Console Profiles and Controller Input Mapping Matrix Configurations
// Protected under 2000% Ultra-Broad Protections

import { APMConsoleProfile } from '../General';

export const probeGameConsoleMatrix = (): APMConsoleProfile => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      isConsole: false,
      consoleType: 'Standard_PC',
      gamepadCount: 0,
      gamepadMapping: [],
    };
  }

  let gamepads: (Gamepad | null)[] = [];
  try {
    if (typeof navigator.getGamepads === 'function') {
      gamepads = Array.from(navigator.getGamepads()).filter((g): g is Gamepad => g !== null);
    }
  } catch {
    // Graceful fallback
  }

  const ua = (navigator.userAgent || '').toLowerCase();
  let isConsole = false;
  let consoleType: APMConsoleProfile['consoleType'] = 'Standard_PC';

  if (ua.includes('playstation') || ua.includes('ps4') || ua.includes('ps5')) {
    isConsole = true;
    consoleType = 'PlayStation_Emulation';
  } else if (ua.includes('xbox')) {
    isConsole = true;
    consoleType = 'Xbox_Emulation';
  } else if (ua.includes('nintendo switch') || ua.includes('nintendo')) {
    isConsole = true;
    consoleType = 'Nintendo_Switch_Emulation';
  } else if (ua.includes('steam deck') || (ua.includes('linux') && ua.includes('valve'))) {
    isConsole = true;
    consoleType = 'Steam_Deck';
  } else if (gamepads.length > 0) {
    consoleType = 'Universal_Gamepad';
  }

  const mapping = gamepads.map((gp, idx) => `Pad_${idx}_${gp.id || 'Standard_Controller'}_Buttons_${gp.buttons.length}_Axes_${gp.axes.length}`);

  return {
    isConsole,
    consoleType,
    gamepadCount: gamepads.length,
    gamepadMapping: mapping,
  };
};

export const GameConsoles = {
  probe: probeGameConsoleMatrix,
};

export default GameConsoles;
