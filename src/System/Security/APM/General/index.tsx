// APM (Anything Platform Module) General Configuration & Base Types
// Protected under 2000% Ultra-Broad Protections

export interface APMVirtualRegisterState {
  regAX: number;
  regBX: number;
  regCX: number;
  regDX: number;
  regFlags: number;
  virtualCycleCount: number;
  deterministicSeed: string;
}

export type MachineFormFactor = 'Desktop' | 'Laptop' | 'Mobile' | 'Tablet' | 'Arcade_Cabinet' | 'Console' | 'Virtual_Machine' | 'Embedded';

export interface APMHardwareMetrics {
  gpuRenderer: string;
  gpuVendor: string;
  hardwareConcurrency: number;
  deviceMemoryGB?: number;
  maxTouchPoints: number;
  screenResolution: { width: number; height: number; pixelRatio: number };
  colorDepth: number;
  audioSampleRate?: number;
}

export interface APMProcessorProfile {
  logicalCores: number;
  estimatedClockSpeedGHz: number;
  benchmarkScoreMs: number;
  architectureHint: 'x86_64' | 'ARM64' | 'x86_32' | 'RISC-V' | 'Universal_Emulated';
}

export interface APMConsoleProfile {
  isConsole: boolean;
  consoleType: 'Standard_PC' | 'PlayStation_Emulation' | 'Xbox_Emulation' | 'Nintendo_Switch_Emulation' | 'Steam_Deck' | 'Arcade_Rig' | 'Universal_Gamepad';
  gamepadCount: number;
  gamepadMapping: string[];
}

export interface APMOSProfile {
  osFamily: 'Linux' | 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Free-DOS' | 'MS-DOS' | 'BSD' | 'Unknown_Universal';
  kernelHint: string;
  isOpenSource: boolean;
  isLegacy16BitEmulated: boolean;
  userAgentString: string;
}

export interface APMProfile {
  id: string;
  timestamp: number;
  formFactor: MachineFormFactor;
  hardware: APMHardwareMetrics;
  processor: APMProcessorProfile;
  os: APMOSProfile;
  console: APMConsoleProfile;
  virtualRegisters: APMVirtualRegisterState;
  cryptographicSignature: string;
}

export const generateDeterministicSeed = (inputs: (string | number)[]): string => {
  let hash = 0x811c9dc5;
  const str = inputs.join('|');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return `APM-SEC-${(hash >>> 0).toString(16).padStart(8, '0').toUpperCase()}`;
};

export const defaultVirtualRegisters: APMVirtualRegisterState = {
  regAX: 0x0000,
  regBX: 0x0000,
  regCX: 0x0000,
  regDX: 0x0000,
  regFlags: 0x0202,
  virtualCycleCount: 0,
  deterministicSeed: 'APM-INITIAL-REGISTER-SEED',
};

export const APMGeneral = {
  generateDeterministicSeed,
  defaultVirtualRegisters,
};

export default APMGeneral;
