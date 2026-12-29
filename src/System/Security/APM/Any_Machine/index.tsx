// System-Level Machine Classification Metrics & Device Form-Factor Detection
// Protected under 2000% Ultra-Broad Protections

import { MachineFormFactor } from '../General';
import { probeUniversalHardware } from '../Any_Hardware';

export interface MachineClassification {
  formFactor: MachineFormFactor;
  isVirtualMachine: boolean;
  isTouchEnabled: boolean;
  chassisHint: string;
  reliabilityConfidence: number; // 0 to 100
}

export const classifyMachine = (): MachineClassification => {
  if (typeof window === 'undefined') {
    return {
      formFactor: 'Virtual_Machine',
      isVirtualMachine: true,
      isTouchEnabled: false,
      chassisHint: 'Server Cloud Container',
      reliabilityConfidence: 99,
    };
  }

  const hardware = probeUniversalHardware();
  const ua = (navigator.userAgent || '').toLowerCase();
  const isTouch = hardware.maxTouchPoints > 0;
  const isMobileUA = /android|webos|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua);
  const isTabletUA = /ipad|tablet|(android(?!.*mobile))/i.test(ua);

  let formFactor: MachineFormFactor = 'Desktop';
  let chassisHint = 'Standard Desktop Rig';
  let isVM = false;

  // Check for Virtual Machine signatures in GPU renderer
  const lowerGPU = hardware.gpuRenderer.toLowerCase();
  if (
    lowerGPU.includes('vmware') ||
    lowerGPU.includes('virtualbox') ||
    lowerGPU.includes('llvmpipe') ||
    lowerGPU.includes('mesa offscreen') ||
    lowerGPU.includes('swiftshader')
  ) {
    isVM = true;
    formFactor = 'Virtual_Machine';
    chassisHint = 'Virtualization Hypervisor Sandbox';
  } else if (isTabletUA || (isTouch && hardware.screenResolution.width >= 768 && hardware.screenResolution.width <= 1366)) {
    formFactor = 'Tablet';
    chassisHint = 'Portable Touch Slate';
  } else if (isMobileUA || (isTouch && hardware.screenResolution.width < 768)) {
    formFactor = 'Mobile';
    chassisHint = 'Handheld Smart Device';
  } else if (isTouch && hardware.screenResolution.width > 1366) {
    formFactor = 'Laptop';
    chassisHint = 'Touch-Capable Laptop / Convertible';
  }

  return {
    formFactor,
    isVirtualMachine: isVM,
    isTouchEnabled: isTouch,
    chassisHint,
    reliabilityConfidence: 95,
  };
};

export const AnyMachine = {
  classify: classifyMachine,
};

export default AnyMachine;
