/**
 * CPU Logic - Hardware Virtualization Tool
 * Uses real browser hardwareConcurrency, frame-budget time slicing,
 * and cooperative task scheduling to treat CPU cores as a meaningful tool.
 */

export type CPUTaskPriority = 'critical' | 'normal' | 'background';

export interface ScheduledCPUTask {
  id: string;
  priority: CPUTaskPriority;
  run: () => void;
}

export interface CPUDiagnostics {
  logicalCores: number;
  recommendedWorkers: number;
  avgTickDurationMs: number;
  frameBudgetMs: number;
  headroomRatio: number;
  queuedTasks: number;
  tasksExecuted: number;
  modelName: string;
}

const PRIORITY_WEIGHT: Record<CPUTaskPriority, number> = {
  critical: 0,
  normal: 1,
  background: 2,
};

export class CPULogic {
  private static instance: CPULogic;
  private taskQueue: ScheduledCPUTask[] = [];
  private avgTickDurationMs: number = 2.0;
  private frameBudgetMs: number = 16.67; // 60 Hz baseline budget
  private tasksExecuted: number = 0;

  private constructor() {}

  public static getInstance(): CPULogic {
    if (!CPULogic.instance) {
      CPULogic.instance = new CPULogic();
    }
    return CPULogic.instance;
  }

  public getLogicalCores(): number {
    if (typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number') {
      return Math.max(1, navigator.hardwareConcurrency);
    }
    return 1;
  }

  public getRecommendedWorkerCount(): number {
    const cores = this.getLogicalCores();
    // Reserve 1 core for UI/main thread responsiveness
    return cores > 1 ? cores - 1 : 1;
  }

  public setTargetRefreshRate(hz: number): void {
    const clampedHz = Math.max(30, Math.min(hz, 240));
    this.frameBudgetMs = 1000 / clampedHz;
  }

  public recordTickDuration(durationMs: number): void {
    const safe = Math.max(0, Math.min(durationMs, 250));
    // Exponential moving average (alpha = 0.15)
    this.avgTickDurationMs = this.avgTickDurationMs * 0.85 + safe * 0.15;
  }

  public enqueueTask(task: ScheduledCPUTask): void {
    this.taskQueue.push(task);
    this.taskQueue.sort((a, b) => PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]);
  }

  /**
   * Executes queued tasks within a strict cooperative time slice so
   * background simulation work never blocks user input or rendering.
   */
  public flushTimeSlice(maxBudgetMs: number = 4.0): number {
    const nowFn = typeof performance !== 'undefined' ? () => performance.now() : () => Date.now();
    const start = nowFn();
    let executed = 0;

    while (this.taskQueue.length > 0) {
      const elapsed = nowFn() - start;
      const next = this.taskQueue[0];
      if (elapsed >= maxBudgetMs && next.priority !== 'critical') {
        break;
      }
      this.taskQueue.shift();
      next.run();
      executed++;
      this.tasksExecuted++;
    }

    this.recordTickDuration(nowFn() - start);
    return executed;
  }

  public runMicroBenchmark(iterations: number = 10000): number {
    const nowFn = typeof performance !== 'undefined' ? () => performance.now() : () => Date.now();
    const safeIterations = Math.max(1000, Math.min(iterations, 200000));
    const start = nowFn();
    let acc = 0;
    for (let i = 1; i <= safeIterations; i++) {
      acc += Math.sqrt(i) * 0.0001;
    }
    const elapsed = Math.max(0.01, nowFn() - start);
    // Keep acc referenced cleanly
    void acc;
    return Number((safeIterations / elapsed / 1000).toFixed(2)); // M-ops/sec
  }

  public getModelName(): string {
    return `Host Virtualized Compute (${this.getLogicalCores()} logical core${this.getLogicalCores() === 1 ? '' : 's'})`;
  }

  public getClockSpeed(): string {
    return `${this.getLogicalCores()} cores @ ${this.frameBudgetMs.toFixed(2)}ms budget`;
  }

  public getDiagnostics(): CPUDiagnostics {
    const headroomRatio = Math.max(
      0,
      Math.min(1, 1 - this.avgTickDurationMs / Math.max(1, this.frameBudgetMs))
    );
    return {
      logicalCores: this.getLogicalCores(),
      recommendedWorkers: this.getRecommendedWorkerCount(),
      avgTickDurationMs: Number(this.avgTickDurationMs.toFixed(2)),
      frameBudgetMs: Number(this.frameBudgetMs.toFixed(2)),
      headroomRatio: Number(headroomRatio.toFixed(3)),
      queuedTasks: this.taskQueue.length,
      tasksExecuted: this.tasksExecuted,
      modelName: this.getModelName(),
    };
  }

  public getStatus(): string {
    const d = this.getDiagnostics();
    return `CPU Tool: ${d.logicalCores} core(s), ${Math.round(d.headroomRatio * 100)}% frame headroom (${d.avgTickDurationMs}ms/${d.frameBudgetMs}ms), ${d.queuedTasks} queued.`;
  }
}

export const cpu = CPULogic.getInstance();
