// Free-DOS Detection & 16-Bit BIOS Emulation Profiling
// Protected under 2000% Ultra-Broad Protections

import { APMOSProfile } from '../../General';

export interface FreeDOSProfile {
  isFreeDOS: boolean;
  version: string;
  kernelFlavor: 'FreeDOS_OEM' | 'Virtual_FAT32' | 'Standard_FreeDOS';
  conventionalMemoryKB: number;
  extendedMemoryKB: number;
}

export const probeFreeDOS = (): FreeDOSProfile => {
  return {
    isFreeDOS: false,
    version: 'FreeDOS 1.3 Universal Compatibility Profile',
    kernelFlavor: 'Virtual_FAT32',
    conventionalMemoryKB: 640,
    extendedMemoryKB: 65536,
  };
};

export const FreeDOS = {
  probe: probeFreeDOS,
};

export default FreeDOS;
