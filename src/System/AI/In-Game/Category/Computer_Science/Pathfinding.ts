/**
 * Weighted graph shortest-path algorithms: A* and Dijkstra.
 * Uses a binary min-heap PriorityQueue for O((V + E) log V) complexity.
 */
import { PriorityQueue } from './PriorityQueue';
import { GraphEdge, GraphNode, HeuristicName, PathResult } from './types';

function computeHeuristic(a: GraphNode, b: GraphNode, metric: HeuristicName): number {
  const dx = Math.abs(a.x - b.x);
  const dy = Math.abs(a.y - b.y);
  const dz = Math.abs((a.z ?? 0) - (b.z ?? 0));

  switch (metric) {
    case 'manhattan':
      return dx + dy + dz;
    case 'chebyshev':
      return Math.max(dx, dy, dz);
    case 'euclidean':
    default:
      return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }
}

function buildAdjacencyList(
  edges: GraphEdge[]
): Map<string, Array<{ to: string; weight: number }>> {
  const adj = new Map<string, Array<{ to: string; weight: number }>>();

  const addEdge = (from: string, to: string, weight: number) => {
    const safeWeight = Math.max(0, weight);
    let list = adj.get(from);
    if (!list) {
      list = [];
      adj.set(from, list);
    }
    list.push({ to, weight: safeWeight });
  };

  for (const edge of edges) {
    addEdge(edge.from, edge.to, edge.weight);
    if (edge.bidirectional) {
      addEdge(edge.to, edge.from, edge.weight);
    }
  }

  return adj;
}

function reconstructPath(cameFrom: Map<string, string>, current: string): string[] {
  const path: string[] = [current];
  let cursor: string | undefined = cameFrom.get(current);
  while (cursor !== undefined) {
    path.push(cursor);
    cursor = cameFrom.get(cursor);
  }
  path.reverse();
  return path;
}

export function findShortestPathAStar(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startId: string,
  goalId: string,
  heuristic: HeuristicName = 'euclidean'
): PathResult {
  const nodeMap = new Map<string, GraphNode>();
  for (const node of nodes) {
    if (node.walkable !== false) {
      nodeMap.set(node.id, node);
    }
  }

  const startNode = nodeMap.get(startId);
  const goalNode = nodeMap.get(goalId);
  if (!startNode || !goalNode) {
    return { path: [], cost: Infinity, visitedCount: 0, found: false };
  }

  if (startId === goalId) {
    return { path: [startId], cost: 0, visitedCount: 1, found: true };
  }

  const adj = buildAdjacencyList(edges);
  const openSet = new PriorityQueue<string>();
  const cameFrom = new Map<string, string>();
  const gScore = new Map<string, number>([[startId, 0]]);
  const closedSet = new Set<string>();

  openSet.push(startId, computeHeuristic(startNode, goalNode, heuristic));

  let visitedCount = 0;
  while (!openSet.isEmpty) {
    const currentId = openSet.pop()!;
    if (closedSet.has(currentId)) continue;
    closedSet.add(currentId);
    visitedCount += 1;

    if (currentId === goalId) {
      return {
        path: reconstructPath(cameFrom, goalId),
        cost: gScore.get(goalId) ?? Infinity,
        visitedCount,
        found: true,
      };
    }

    const neighbors = adj.get(currentId);
    if (!neighbors) continue;
    const currentG = gScore.get(currentId) ?? Infinity;

    for (const neighbor of neighbors) {
      if (closedSet.has(neighbor.to)) continue;
      const neighborNode = nodeMap.get(neighbor.to);
      if (!neighborNode) continue;

      const tentativeG = currentG + neighbor.weight;
      if (tentativeG < (gScore.get(neighbor.to) ?? Infinity)) {
        cameFrom.set(neighbor.to, currentId);
        gScore.set(neighbor.to, tentativeG);
        const fScore = tentativeG + computeHeuristic(neighborNode, goalNode, heuristic);
        openSet.push(neighbor.to, fScore);
      }
    }
  }

  return { path: [], cost: Infinity, visitedCount, found: false };
}

export function findShortestPathDijkstra(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startId: string,
  goalId: string
): PathResult {
  const nodeMap = new Map<string, GraphNode>();
  for (const node of nodes) {
    if (node.walkable !== false) {
      nodeMap.set(node.id, node);
    }
  }

  if (!nodeMap.has(startId) || !nodeMap.has(goalId)) {
    return { path: [], cost: Infinity, visitedCount: 0, found: false };
  }

  if (startId === goalId) {
    return { path: [startId], cost: 0, visitedCount: 1, found: true };
  }

  const adj = buildAdjacencyList(edges);
  const queue = new PriorityQueue<string>();
  const cameFrom = new Map<string, string>();
  const dist = new Map<string, number>([[startId, 0]]);
  const settled = new Set<string>();

  queue.push(startId, 0);

  let visitedCount = 0;
  while (!queue.isEmpty) {
    const currentId = queue.pop()!;
    if (settled.has(currentId)) continue;
    settled.add(currentId);
    visitedCount += 1;

    if (currentId === goalId) {
      return {
        path: reconstructPath(cameFrom, goalId),
        cost: dist.get(goalId) ?? Infinity,
        visitedCount,
        found: true,
      };
    }

    const neighbors = adj.get(currentId);
    if (!neighbors) continue;
    const currentDist = dist.get(currentId) ?? Infinity;

    for (const neighbor of neighbors) {
      if (settled.has(neighbor.to) || !nodeMap.has(neighbor.to)) continue;
      const alt = currentDist + neighbor.weight;
      if (alt < (dist.get(neighbor.to) ?? Infinity)) {
        dist.set(neighbor.to, alt);
        cameFrom.set(neighbor.to, currentId);
        queue.push(neighbor.to, alt);
      }
    }
  }

  return { path: [], cost: Infinity, visitedCount, found: false };
}
