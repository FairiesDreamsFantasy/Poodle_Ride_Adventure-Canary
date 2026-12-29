/**
 * Ultra-Precise Visuals Engine Core
 * Zero-spike frame scheduling, double-buffered rendering mathematical helpers, and frame rate stabilization.
 */

export interface VisualEngineMetrics {
  targetFPS: number;
  frameDeltaMs: number;
  renderScale: number;
  zeroSpikeSmoothing: boolean;
}

export class VisualEngineCore {
  private targetFPS: number = 60;
  private lastFrameTime: number = 0;
  private deltaHistory: number[] = [];

  constructor(targetFPS: number = 60) {
    this.targetFPS = targetFPS;
    this.lastFrameTime = performance.now();
  }

  public computeSmoothDelta(currentTime: number): number {
    const rawDelta = currentTime - this.lastFrameTime;
    this.lastFrameTime = currentTime;

    // Filter out huge micro-stutters or background tab spikes
    const clampedDelta = Math.min(Math.max(rawDelta, 1.0), 50.0);
    
    this.deltaHistory.push(clampedDelta);
    if (this.deltaHistory.length > 10) {
      this.deltaHistory.shift();
    }

    const sum = this.deltaHistory.reduce((a, b) => a + b, 0);
    return sum / this.deltaHistory.length;
  }

  public calculateAdaptivePixelScale(containerWidth: number, targetWidth: number): number {
    if (targetWidth <= 0) return 1.0;
    const ratio = containerWidth / targetWidth;
    return Math.max(0.25, Math.min(16.0, ratio));
  }
}

export const VisualEngine = new VisualEngineCore();
