/**
 * Core types for in-game Computer Science data structures and algorithms.
 */

export interface SpatialPoint {
  x: number;
  y: number;
}

export interface AABB {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  z?: number;
  walkable?: boolean;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number;
  bidirectional?: boolean;
}

export type HeuristicName = 'euclidean' | 'manhattan' | 'chebyshev';

export interface PathResult {
  path: string[];
  cost: number;
  visitedCount: number;
  found: boolean;
}

export interface IndexedItem<T> extends SpatialPoint {
  id: string;
  data: T;
}

export interface StatsSnapshot {
  count: number;
  mean: number;
  variance: number;
  stdDev: number;
  min: number;
  max: number;
}
