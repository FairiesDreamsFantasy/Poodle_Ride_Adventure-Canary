/**
 * System/Engine/Computer_Science/Data_Structures/index.ts
 *
 * Imprint: Fairies Dreams & Fantasy
 * Fundamental Computer Science Data Structures:
 * 1. Binary Min-Heap PriorityQueue for O((V + E) log V) pathfinding.
 * 2. DisjointSetUnion (Union-Find with Path Compression & Union by Rank)
 *    for O(alpha(N)) graph connectivity verification.
 */

export interface HeapEntry<T> {
  item: T;
  priority: number;
}

export class PriorityQueue<T> {
  private heap: HeapEntry<T>[] = [];

  public isEmpty(): boolean {
    return this.heap.length === 0;
  }

  public size(): number {
    return this.heap.length;
  }

  public enqueue(item: T, priority: number): void {
    this.heap.push({ item, priority });
    this.bubbleUp(this.heap.length - 1);
  }

  public dequeue(): T | undefined {
    if (this.heap.length === 0) return undefined;
    const min = this.heap[0].item;
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }
    return min;
  }

  private bubbleUp(index: number): void {
    let idx = index;
    const element = this.heap[idx];
    while (idx > 0) {
      const parentIdx = (idx - 1) >> 1;
      const parent = this.heap[parentIdx];
      if (element.priority >= parent.priority) break;
      this.heap[parentIdx] = element;
      this.heap[idx] = parent;
      idx = parentIdx;
    }
  }

  private sinkDown(index: number): void {
    let idx = index;
    const length = this.heap.length;
    const element = this.heap[idx];

    while (true) {
      const leftIdx = (idx << 1) + 1;
      const rightIdx = leftIdx + 1;
      let swapIdx = -1;

      if (leftIdx < length && this.heap[leftIdx].priority < element.priority) {
        swapIdx = leftIdx;
      }

      if (rightIdx < length) {
        const rightLessThanSwap =
          swapIdx === -1
            ? this.heap[rightIdx].priority < element.priority
            : this.heap[rightIdx].priority < this.heap[swapIdx].priority;
        if (rightLessThanSwap) {
          swapIdx = rightIdx;
        }
      }

      if (swapIdx === -1) break;
      this.heap[idx] = this.heap[swapIdx];
      this.heap[swapIdx] = element;
      idx = swapIdx;
    }
  }
}

export class DisjointSetUnion<T> {
  private parent = new Map<T, T>();
  private rank = new Map<T, number>();

  public makeSet(x: T): void {
    if (!this.parent.has(x)) {
      this.parent.set(x, x);
      this.rank.set(x, 0);
    }
  }

  public find(x: T): T {
    if (!this.parent.has(x)) {
      this.makeSet(x);
      return x;
    }
    const p = this.parent.get(x)!;
    if (p !== x) {
      const root = this.find(p);
      this.parent.set(x, root);
      return root;
    }
    return x;
  }

  public union(a: T, b: T): void {
    const rootA = this.find(a);
    const rootB = this.find(b);
    if (rootA === rootB) return;

    const rankA = this.rank.get(rootA) ?? 0;
    const rankB = this.rank.get(rootB) ?? 0;

    if (rankA < rankB) {
      this.parent.set(rootA, rootB);
    } else if (rankA > rankB) {
      this.parent.set(rootB, rootA);
    } else {
      this.parent.set(rootB, rootA);
      this.rank.set(rootA, rankA + 1);
    }
  }

  public connected(a: T, b: T): boolean {
    if (!this.parent.has(a) || !this.parent.has(b)) return false;
    return this.find(a) === this.find(b);
  }
}
