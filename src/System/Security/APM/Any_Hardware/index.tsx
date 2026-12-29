// Universal Peripheral Probing & Hardware Identification Logic
// Protected under 2000% Ultra-Broad Protections

import { APMHardwareMetrics } from '../General';

export const probeUniversalHardware = (): APMHardwareMetrics => {
  if (typeof window === 'undefined') {
    return {
      gpuRenderer: 'Virtual_Server_Renderer',
      gpuVendor: 'System_Virtualization',
      hardwareConcurrency: 4,
      deviceMemoryGB: 8,
      maxTouchPoints: 0,
      screenResolution: { width: 1920, height: 1080, pixelRatio: 1 },
      colorDepth: 24,
      audioSampleRate: 44100,
    };
  }

  let gpuRenderer = 'Universal_Hardware_Canvas';
  let gpuVendor = 'Universal_Vendor';

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl && 'getExtension' in gl) {
      const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        gpuRenderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || gpuRenderer;
        gpuVendor = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) || gpuVendor;
      }
    }
  } catch {
    // Graceful fallback for sandboxed environments
  }

  const nav = navigator as unknown as {
    hardwareConcurrency?: number;
    deviceMemory?: number;
    maxTouchPoints?: number;
  };

  const win = window;
  const screen = win.screen || { width: 1920, height: 1080, colorDepth: 24 };

  return {
    gpuRenderer,
    gpuVendor,
    hardwareConcurrency: nav.hardwareConcurrency || 4,
    deviceMemoryGB: nav.deviceMemory || 8,
    maxTouchPoints: nav.maxTouchPoints || 0,
    screenResolution: {
      width: screen.width || 1920,
      height: screen.height || 1080,
      pixelRatio: win.devicePixelRatio || 1,
    },
    colorDepth: screen.colorDepth || 24,
    audioSampleRate: 44100,
  };
};

export const AnyHardware = {
  probe: probeUniversalHardware,
};

export default AnyHardware;
