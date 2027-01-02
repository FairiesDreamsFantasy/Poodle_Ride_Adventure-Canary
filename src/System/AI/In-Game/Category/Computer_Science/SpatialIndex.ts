/**
 * 2D Quadtree spatial index for fast range and radius queries
 * across exploratory arenas, obstacles, and proximity triggers.
 */
import { AABB, IndexedItem, SpatialPoint } from './types';

function containsPoint(box: AABB, pt: SpatialPoint): boolean {
  return (
    pt.x >= box.x &&
    pt.x <= box.x + box.width &&
    pt.y >= box.y &&
    pt.y <= box.y + box.height
  );
}

function intersectsBox(a: AABB, b: AABB): boolean {
  return !(
    b.x > a.x + a.width ||
    b.x + b.width < a.x ||
    b.y > a.y + a.height ||
    b.y + b.height < a.y
  );
}

export class Quadtree<T> {
  private readonly boundary: AABB;
  private readonly capacity: number;
  private readonly maxDepth: number;
  private readonly depth: number;
  private items: IndexedItem<T>[] = [];
  private children: [Quadtree<T>, Quadtree<T>, Quadtree<T>, Quadtree<T>] | null = null;
  private totalCount = 0;

  constructor(boundary: AABB, capacity: number = 8, maxDepth: number = 8, depth: number = 0) {
    this.boundary = boundary;
    this.capacity = Math.max(1, capacity);
    this.maxDepth = Math.max(1, maxDepth);
    this.depth = depth;
  }

  get size(): number {
    return this.totalCount;
  }

  insert(item: IndexedItem<T>): boolean {
    if (!containsPoint(this.boundary, item)) {
      return false;
    }

    if (
      this.children === null &&
      (this.items.length < this.capacity || this.depth >= this.maxDepth)
    ) {
      this.items.push(item);
      this.totalCount += 1;
      return true;
    }

    if (this.children === null) {
      this.subdivide();
    }

    for (const child of this.children!) {
      if (child.insert(item)) {
        this.totalCount += 1;
        return true;
      }
    }

    return false;
  }

  queryRange(range: AABB, results: IndexedItem<T>[] = []): IndexedItem<T>[] {
    if (!intersectsBox(this.boundary, range)) {
      return results;
    }

    for (const item of this.items) {
      if (containsPoint(range, item)) {
        results.push(item);
      }
    }

    if (this.children !== null) {
      for (const child of this.children) {
        child.queryRange(range, results);
      }
    }

    return results;
  }

  queryRadius(center: SpatialPoint, radius: number): IndexedItem<T>[] {
    const safeRadius = Math.max(0, radius);
    const boundingBox: AABB = {
      x: center.x - safeRadius,
      y: center.y - safeRadius,
      width: safeRadius * 2,
      height: safeRadius * 2,
    };

    const candidates = this.queryRange(boundingBox);
    const radiusSq = safeRadius * safeRadius;

    return candidates.filter((item) => {
      const dx = item.x - center.x;
      const dy = item.y - center.y;
      return dx * dx + dy * dy <= radiusSq;
    });
  }

  clear(): void {
    this.items = [];
    this.children = null;
    this.totalCount = 0;
  }

  private subdivide(): void {
    const { x, y, width, height } = this.boundary;
    const halfW = width / 2;
    const halfH = height / 2;
    const nextDepth = this.depth + 1;

    this.children = [
      new Quadtree<T>({ x, y, width: halfW, height: halfH }, this.capacity, this.maxDepth, nextDepth),
      new Quadtree<T>({ x: x + halfW, y, width: halfW, height: halfH }, this.capacity, this.maxDepth, nextDepth),
      new Quadtree<T>({ x, y: y + halfH, width: halfW, height: halfH }, this.capacity, this.maxDepth, nextDepth),
      new Quadtree<T>({ x: x + halfW, y: y + halfH, width: halfW, height: halfH }, this.capacity, this.maxDepth, nextDepth),
    ];

    const existing = this.items;
    this.items = [];
    for (const item of existing) {
      for (const child of this.children) {
        if (child.insert(item)) {
          break;
        }
      }
    }
  }
}
