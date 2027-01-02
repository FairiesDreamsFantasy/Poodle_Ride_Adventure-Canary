/**
 * HDMI Card Logic - Display Signal & Bandwidth Calculation Tool
 * Reads real viewport/screen resolution, color depth, HDR / wide-gamut
 * capabilities, and computes exact uncompressed video/audio bandwidth.
 */

export interface DisplaySignalProfile {
  widthPx: number;
  heightPx: number;
  devicePixelRatio: number;
  colorDepthBits: number;
  estimatedRefreshHz: number;
  supportsHDR: boolean;
  supportsP3: boolean;
  requiredBandwidthGbps: number;
  orientation: string;
}

export class HDMICardLogic {
  private static instance: HDMICardLogic;
  private lastSignalType: 'Video' | 'Audio' | 'Composite' = 'Composite';
  private transmissions: number = 0;

  private constructor() {}

  public static getInstance(): HDMICardLogic {
    if (!HDMICardLogic.instance) {
      HDMICardLogic.instance = new HDMICardLogic();
    }
    return HDMICardLogic.instance;
  }

  public computeVideoBandwidthGbps(
    widthPx: number,
    heightPx: number,
    refreshHz: number = 60,
    bitsPerChannel: number = 8,
    channels: number = 3
  ): number {
    // 1.15 overhead accounts for blanking intervals and framing
    const bitsPerSecond =
      widthPx * heightPx * refreshHz * bitsPerChannel * channels * 1.15;
    return Number((bitsPerSecond / 1e9).toFixed(3));
  }

  public getDisplayProfile(refreshHz: number = 60): DisplaySignalProfile {
    if (typeof window === 'undefined') {
      return {
        widthPx: 1500,
        heightPx: 1000,
        devicePixelRatio: 1,
        colorDepthBits: 24,
        estimatedRefreshHz: refreshHz,
        supportsHDR: false,
        supportsP3: false,
        requiredBandwidthGbps: this.computeVideoBandwidthGbps(1500, 1000, refreshHz, 8, 3),
        orientation: 'landscape-primary',
      };
    }

    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const widthPx = Math.round((window.screen?.width || window.innerWidth || 1500) * dpr);
    const heightPx = Math.round((window.screen?.height || window.innerHeight || 1000) * dpr);
    const colorDepthBits = window.screen?.colorDepth || 24;
    const bitsPerChannel = Math.max(8, Math.round(colorDepthBits / 3));
    const supportsHDR = Boolean(window.matchMedia?.('(dynamic-range: high)').matches);
    const supportsP3 = Boolean(window.matchMedia?.('(color-gamut: p3)').matches);
    const orientation = window.screen?.orientation?.type || (widthPx >= heightPx ? 'landscape-primary' : 'portrait-primary');
    const requiredBandwidthGbps = this.computeVideoBandwidthGbps(
      widthPx,
      heightPx,
      refreshHz,
      bitsPerChannel,
      3
    );

    return {
      widthPx,
      heightPx,
      devicePixelRatio: dpr,
      colorDepthBits,
      estimatedRefreshHz: refreshHz,
      supportsHDR,
      supportsP3,
      requiredBandwidthGbps,
      orientation,
    };
  }

  public transmitSignal(type: 'Video' | 'Audio'): DisplaySignalProfile {
    this.lastSignalType = type;
    this.transmissions++;
    return this.getDisplayProfile();
  }

  public getLastSignalMeta() {
    return {
      lastSignalType: this.lastSignalType,
      transmissions: this.transmissions,
    };
  }

  public getStatus(): string {
    const p = this.getDisplayProfile();
    return `HDMI Tool: ${p.widthPx}×${p.heightPx} (${p.colorDepthBits}-bit${p.supportsHDR ? ' HDR' : ''}${p.supportsP3 ? ' P3' : ''}), est. ${p.requiredBandwidthGbps} Gbps @ ${p.estimatedRefreshHz}Hz.`;
  }
}

export const hdmiCard = HDMICardLogic.getInstance();
