/**
 * Sound Card Logic - Web Audio Hardware Capability & Headroom Tool
 * Measures live AudioContext sample rate, channel count, base latency,
 * and active synthesis node budgets to keep audio responsive and glitch-free.
 */

export interface SoundCardDiagnostics {
  webAudioSupported: boolean;
  sampleRate: number;
  baseLatencyMs: number | null;
  maxChannelCount: number;
  state: string;
  activeVoices: number;
  maxRecommendedVoices: number;
  headroomRatio: number;
}

export class SoundCardLogic {
  private static instance: SoundCardLogic;
  private sampleRate: number = 48000;
  private baseLatencyMs: number | null = null;
  private maxChannelCount: number = 2;
  private state: string = 'uninitialized';
  private activeVoices: number = 0;
  private maxRecommendedVoices: number = 32;

  private constructor() {}

  public static getInstance(): SoundCardLogic {
    if (!SoundCardLogic.instance) {
      SoundCardLogic.instance = new SoundCardLogic();
    }
    return SoundCardLogic.instance;
  }

  public inspectAudioContext(ctx: AudioContext): SoundCardDiagnostics {
    this.sampleRate = ctx.sampleRate || 48000;
    this.baseLatencyMs =
      typeof (ctx as any).baseLatency === 'number'
        ? Number(((ctx as any).baseLatency * 1000).toFixed(2))
        : null;
    this.maxChannelCount = ctx.destination?.maxChannelCount || 2;
    this.state = ctx.state || 'running';
    return this.getDiagnostics();
  }

  public registerActiveVoices(count: number): void {
    this.activeVoices = Math.max(0, Math.floor(count));
  }

  public setVoiceBudget(maxVoices: number): void {
    this.maxRecommendedVoices = Math.max(4, Math.min(maxVoices, 256));
  }

  public estimateBufferMemoryBytes(seconds: number, channels: number = 2): number {
    return Math.ceil(Math.max(0, seconds) * this.sampleRate * Math.max(1, channels) * 4);
  }

  public getDiagnostics(): SoundCardDiagnostics {
    const webAudioSupported =
      typeof window !== 'undefined' &&
      Boolean(window.AudioContext || (window as any).webkitAudioContext);
    const headroomRatio = Math.max(
      0,
      Math.min(1, 1 - this.activeVoices / Math.max(1, this.maxRecommendedVoices))
    );
    return {
      webAudioSupported,
      sampleRate: this.sampleRate,
      baseLatencyMs: this.baseLatencyMs,
      maxChannelCount: this.maxChannelCount,
      state: this.state,
      activeVoices: this.activeVoices,
      maxRecommendedVoices: this.maxRecommendedVoices,
      headroomRatio: Number(headroomRatio.toFixed(3)),
    };
  }

  public processAudioStream(ctx?: AudioContext): SoundCardDiagnostics {
    if (ctx) {
      return this.inspectAudioContext(ctx);
    }
    return this.getDiagnostics();
  }

  public getStatus(): string {
    const d = this.getDiagnostics();
    const latency = d.baseLatencyMs !== null ? `, ${d.baseLatencyMs}ms latency` : '';
    return `Sound Card Tool: ${d.sampleRate / 1000}kHz, ${d.maxChannelCount}ch (${d.state})${latency}, voice headroom ${Math.round(d.headroomRatio * 100)}%.`;
  }
}

export const soundCard = SoundCardLogic.getInstance();
