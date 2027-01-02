/**
 * RAM Logic - Hardware Virtualization & Memory Pool Tool
 * Uses real browser deviceMemory / performance.memory signals, LRU caching,
 * and registered cleanup hooks so memory is managed constructively as a tool.
 */

export interface RAMSnapshot {
  usedHeapMB: number | null;
  totalHeapMB: number | null;
  heapLimitMB: number | null;
  deviceMemoryGB: number | null;
  cacheEntries: number;
  maxCacheEntries: number;
  pressureRatio: number;
}

export interface RAMOptimizationResult {
  evictedCacheEntries: number;
  cleanupHooksRun: number;
  snapshotAfter: RAMSnapshot;
}

export class RAMLogic {
  private static instance: RAMLogic;
  private cache = new Map<string, { value: unknown; lastAccessed: number }>();
  private maxCacheEntries: number = 256;
  private cleanupHooks = new Set<() => number | void>();
  private lastUsedHeapMB: number | null = null;

  private constructor() {}

  public static getInstance(): RAMLogic {
    if (!RAMLogic.instance) {
      RAMLogic.instance = new RAMLogic();
    }
    return RAMLogic.instance;
  }

  public setMaxCacheEntries(limit: number): void {
    this.maxCacheEntries = Math.max(16, Math.min(limit, 8192));
    this.evictIfNeeded();
  }

  public setCache<T>(key: string, value: T): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    this.cache.set(key, { value, lastAccessed: Date.now() });
    this.evictIfNeeded();
  }

  public getCache<T>(key: string): T | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    // Refresh recency (Map preserves insertion order)
    this.cache.delete(key);
    entry.lastAccessed = Date.now();
    this.cache.set(key, entry);
    return entry.value as T;
  }

  public registerCleanupHook(hook: () => number | void): () => void {
    this.cleanupHooks.add(hook);
    return () => {
      this.cleanupHooks.delete(hook);
    };
  }

  private evictIfNeeded(): number {
    let evicted = 0;
    while (this.cache.size > this.maxCacheEntries) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey === undefined) break;
      this.cache.delete(oldestKey);
      evicted++;
    }
    return evicted;
  }

  public monitorUsage(): RAMSnapshot {
    const perfMemory =
      typeof performance !== 'undefined' ? (performance as any).memory : undefined;
    const usedHeapMB = perfMemory
      ? Math.round((perfMemory.usedJSHeapSize / (1024 * 1024)) * 10) / 10
      : null;
    const totalHeapMB = perfMemory
      ? Math.round((perfMemory.totalJSHeapSize / (1024 * 1024)) * 10) / 10
      : null;
    const heapLimitMB = perfMemory
      ? Math.round((perfMemory.jsHeapSizeLimit / (1024 * 1024)) * 10) / 10
      : null;
    const deviceMemoryGB =
      typeof navigator !== 'undefined' && typeof (navigator as any).deviceMemory === 'number'
        ? (navigator as any).deviceMemory
        : null;

    this.lastUsedHeapMB = usedHeapMB;

    const heapRatio =
      usedHeapMB !== null && heapLimitMB && heapLimitMB > 0
        ? usedHeapMB / heapLimitMB
        : 0;
    const cacheRatio = this.cache.size / Math.max(1, this.maxCacheEntries);
    const pressureRatio = Number(Math.max(heapRatio, cacheRatio).toFixed(3));

    return {
      usedHeapMB,
      totalHeapMB,
      heapLimitMB,
      deviceMemoryGB,
      cacheEntries: this.cache.size,
      maxCacheEntries: this.maxCacheEntries,
      pressureRatio,
    };
  }

  public optimize(targetFillRatio: number = 0.7): RAMOptimizationResult {
    const desiredMax = Math.max(0, Math.floor(this.maxCacheEntries * targetFillRatio));
    let evictedCacheEntries = 0;

    while (this.cache.size > desiredMax) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey === undefined) break;
      this.cache.delete(oldestKey);
      evictedCacheEntries++;
    }

    let cleanupHooksRun = 0;
    for (const hook of this.cleanupHooks) {
      hook();
      cleanupHooksRun++;
    }

    return {
      evictedCacheEntries,
      cleanupHooksRun,
      snapshotAfter: this.monitorUsage(),
    };
  }

  public getStatus(): string {
    const snap = this.monitorUsage();
    const heapPart =
      snap.usedHeapMB !== null && snap.heapLimitMB !== null
        ? `${snap.usedHeapMB}MB / ${snap.heapLimitMB}MB JS heap`
        : snap.deviceMemoryGB !== null
        ? `${snap.deviceMemoryGB}GB host memory reported`
        : 'Browser heap API unavailable';
    return `RAM Tool: ${heapPart}, cache ${snap.cacheEntries}/${snap.maxCacheEntries} entries, pressure ${Math.round(snap.pressureRatio * 100)}%.`;
  }

  public getLastUsedHeapMB(): number | null {
    return this.lastUsedHeapMB;
  }
}

export const ram = RAMLogic.getInstance();
