/**
 * Numerically stable online statistics (Welford's algorithm),
 * sliding-window averaging, and linear-interpolation percentiles.
 */
import { StatsSnapshot } from './types';

export class OnlineStats {
  private count = 0;
  private meanValue = 0;
  private m2 = 0;
  private minValue = Infinity;
  private maxValue = -Infinity;

  push(value: number): void {
    if (!Number.isFinite(value)) return;
    this.count += 1;
    const delta = value - this.meanValue;
    this.meanValue += delta / this.count;
    const delta2 = value - this.meanValue;
    this.m2 += delta * delta2;

    if (value < this.minValue) this.minValue = value;
    if (value > this.maxValue) this.maxValue = value;
  }

  getSnapshot(): StatsSnapshot {
    if (this.count === 0) {
      return {
        count: 0,
        mean: 0,
        variance: 0,
        stdDev: 0,
        min: 0,
        max: 0,
      };
    }

    const variance = this.count > 1 ? this.m2 / (this.count - 1) : 0;
    return {
      count: this.count,
      mean: this.meanValue,
      variance,
      stdDev: Math.sqrt(variance),
      min: this.minValue,
      max: this.maxValue,
    };
  }

  reset(): void {
    this.count = 0;
    this.meanValue = 0;
    this.m2 = 0;
    this.minValue = Infinity;
    this.maxValue = -Infinity;
  }
}

export class SlidingWindowAverage {
  private readonly capacity: number;
  private readonly buffer: number[];
  private writeIndex = 0;
  private count = 0;
  private sum = 0;

  constructor(windowSize: number) {
    this.capacity = Math.max(1, Math.floor(windowSize));
    this.buffer = new Array(this.capacity).fill(0);
  }

  push(value: number): number {
    if (!Number.isFinite(value)) return this.average;

    if (this.count === this.capacity) {
      this.sum -= this.buffer[this.writeIndex];
    } else {
      this.count += 1;
    }

    this.buffer[this.writeIndex] = value;
    this.sum += value;
    this.writeIndex = (this.writeIndex + 1) % this.capacity;
    return this.average;
  }

  get average(): number {
    return this.count === 0 ? 0 : this.sum / this.count;
  }

  get size(): number {
    return this.count;
  }

  reset(): void {
    this.buffer.fill(0);
    this.writeIndex = 0;
    this.count = 0;
    this.sum = 0;
  }
}

/**
 * Computes the p-th percentile (0..100) using linear interpolation (Type 7).
 */
export function percentile(samples: readonly number[], p: number): number {
  const valid = samples.filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
  if (valid.length === 0) return 0;
  if (valid.length === 1) return valid[0];

  const clampedP = Math.max(0, Math.min(100, p));
  const rank = (clampedP / 100) * (valid.length - 1);
  const lower = Math.floor(rank);
  const upper = Math.ceil(rank);
  const fraction = rank - lower;

  return valid[lower] + fraction * (valid[upper] - valid[lower]);
}
