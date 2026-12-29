// Open-Source Operating System Detection Matrix Aggregator
// Protected under 2000% Ultra-Broad Protections

import { FreeDOS, probeFreeDOS } from './Free-DOS';
import { Linux, probeLinux } from './Linux';

export * from './Free-DOS';
export * from './Linux';

export interface OpenSourceOSMatrix {
  freeDOS: ReturnType<typeof probeFreeDOS>;
  linux: ReturnType<typeof probeLinux>;
  isOpenSourceDetected: boolean;
}

export const probeOpenSourceOSMatrix = (): OpenSourceOSMatrix => {
  const linux = probeLinux();
  const freeDOS = probeFreeDOS();

  return {
    freeDOS,
    linux,
    isOpenSourceDetected: linux.isLinux || freeDOS.isFreeDOS,
  };
};

export const OpenSourceOS = {
  probe: probeOpenSourceOSMatrix,
  FreeDOS,
  Linux,
};

export default OpenSourceOS;
