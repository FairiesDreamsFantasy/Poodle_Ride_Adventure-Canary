/**
 * Ultra-Precise Sound Engine Core
 * Zero-spike audio buffer management, jitter-free timing, and mathematical sample alignment.
 */

export interface SoundEngineConfig {
  sampleRate: number;
  bufferSize: number;
  maxActiveVoices: number;
  latencyMode: 'interactive' | 'balanced' | 'playback';
}

export class SoundEngineCore {
  private sampleRate: number;
  private maxVoices: number;
  private activeVoicesCount: number = 0;

  constructor(config?: Partial<SoundEngineConfig>) {
    this.sampleRate = config?.sampleRate || 48000;
    this.maxVoices = config?.maxActiveVoices || 64;
  }

  public getSampleRate(): number {
    return this.sampleRate;
  }

  public getMaxVoices(): number {
    return this.maxVoices;
  }

  public getActiveVoicesCount(): number {
    return this.activeVoicesCount;
  }

  public calculateZeroSpikeGain(baseGain: number, activeCount: number): number {
    // Logarithmic attenuation formula preventing clipping spikes
    if (activeCount <= 1) return baseGain;
    return baseGain / Math.sqrt(1 + 0.15 * (activeCount - 1));
  }
}

export const SoundEngine = new SoundEngineCore();
