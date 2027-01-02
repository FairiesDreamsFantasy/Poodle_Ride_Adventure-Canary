/**
 * Video Card Logic - Frame Pacing & Adaptive Render Pipeline Tool
 * Tracks real frame durations, FPS, dropped frames, and recommends
 * optimal devicePixelRatio scaling so visuals remain smooth across hardware.
 */

export interface VideoFrameMetrics {
  fps: number;
  avgFrameMs: number;
  droppedFrames: number;
  recommendedPixelRatio: number;
  nativePixelRatio: number;
  totalFrames: number;
}

export class VideoCardLogic {
  private static instance: VideoCardLogic;
  private frameTimesMs: number[] = [];
  private readonly maxSamples = 60;
  private lastTimestampMs: number | null = null;
  private droppedFrames: number = 0;
  private totalFrames: number = 0;
  private targetFrameMs: number = 16.67;
  private recommendedPixelRatio: number = 1;

  private constructor() {
    this.recommendedPixelRatio = this.getNativePixelRatio();
  }

  public static getInstance(): VideoCardLogic {
    if (!VideoCardLogic.instance) {
      VideoCardLogic.instance = new VideoCardLogic();
    }
    return VideoCardLogic.instance;
  }

  public getNativePixelRatio(): number {
    if (typeof window !== 'undefined' && typeof window.devicePixelRatio === 'number') {
      return Math.max(1, Math.min(window.devicePixelRatio, 3));
    }
    return 1;
  }

  public setTargetFPS(fps: number): void {
    const safeFps = Math.max(24, Math.min(fps, 240));
    this.targetFrameMs = 1000 / safeFps;
  }

  public recordFrame(timestampMs?: number): VideoFrameMetrics {
    const now =
      timestampMs !== undefined
        ? timestampMs
        : typeof performance !== 'undefined'
        ? performance.now()
        : Date.now();

    if (this.lastTimestampMs !== null) {
      const delta = Math.max(0.5, Math.min(now - this.lastTimestampMs, 250));
      this.frameTimesMs.push(delta);
      if (this.frameTimesMs.length > this.maxSamples) {
        this.frameTimesMs.shift();
      }
      if (delta > this.targetFrameMs * 1.5) {
        this.droppedFrames++;
      }
      this.updateAdaptiveScale();
    }

    this.lastTimestampMs = now;
    this.totalFrames++;
    return this.getMetrics();
  }

  private updateAdaptiveScale(): void {
    const avg = this.getAverageFrameMs();
    const nativeDpr = this.getNativePixelRatio();
    if (avg > this.targetFrameMs * 1.35) {
      this.recommendedPixelRatio = Math.max(0.75, Number((this.recommendedPixelRatio - 0.1).toFixed(2)));
    } else if (avg < this.targetFrameMs * 0.95 && this.recommendedPixelRatio < nativeDpr) {
      this.recommendedPixelRatio = Math.min(nativeDpr, Number((this.recommendedPixelRatio + 0.05).toFixed(2)));
    }
  }

  private getAverageFrameMs(): number {
    if (this.frameTimesMs.length === 0) return this.targetFrameMs;
    const sum = this.frameTimesMs.reduce((a, b) => a + b, 0);
    return sum / this.frameTimesMs.length;
  }

  public getMetrics(): VideoFrameMetrics {
    const avgFrameMs = this.getAverageFrameMs();
    const fps = avgFrameMs > 0 ? Math.min(240, 1000 / avgFrameMs) : 60;
    return {
      fps: Number(fps.toFixed(1)),
      avgFrameMs: Number(avgFrameMs.toFixed(2)),
      droppedFrames: this.droppedFrames,
      recommendedPixelRatio: this.recommendedPixelRatio,
      nativePixelRatio: this.getNativePixelRatio(),
      totalFrames: this.totalFrames,
    };
  }

  public renderFrame(timestampMs?: number): VideoFrameMetrics {
    return this.recordFrame(timestampMs);
  }

  public resetMetrics(): void {
    this.frameTimesMs = [];
    this.lastTimestampMs = null;
    this.droppedFrames = 0;
    this.totalFrames = 0;
    this.recommendedPixelRatio = this.getNativePixelRatio();
  }

  public getStatus(): string {
    const m = this.getMetrics();
    return `Video Card Tool: ${m.fps} FPS (${m.avgFrameMs}ms), adaptive DPR ${m.recommendedPixelRatio}/${m.nativePixelRatio}, ${m.droppedFrames} dropped.`;
  }
}

export const videoCard = VideoCardLogic.getInstance();
