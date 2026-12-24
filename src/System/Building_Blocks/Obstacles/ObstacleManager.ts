import { GameState } from '../../AI/In-Game/Logic/GameLogic';
import { CourseGraphEngine } from '@/src/System/Engine/Computer_Science/Course_Graph';

export interface Obstacle {
  id: string;
  type: 'Bush' | 'Rock' | 'Wheat';
  distance: number; // Distance from the start of the current segment in feet
  isJumped: boolean;
}

export const METERS_TO_FEET = 3.28084;
export const MIN_PATH_OBSTACLE_SPACING_METERS = 300;
export const MIN_PATH_OBSTACLE_SPACING_FEET = MIN_PATH_OBSTACLE_SPACING_METERS * METERS_TO_FEET; // 984.252 ft (300m minimum)

/**
 * Pure mathematical guard ensuring every obstacle in a path-based sequence
 * starts at least `minSpacingFeet` from origin and maintains >= `minSpacingFeet`
 * between consecutive obstacles.
 */
export function enforceMinimumPathObstacleSpacing(
  obstacles: Obstacle[],
  minSpacingFeet: number = MIN_PATH_OBSTACLE_SPACING_FEET
): Obstacle[] {
  if (obstacles.length === 0) return [];
  const sorted = [...obstacles].sort((a, b) => a.distance - b.distance);
  const spaced: Obstacle[] = [];
  let lastValidDist = 0;

  for (const obs of sorted) {
    if (obs.distance >= minSpacingFeet && (spaced.length === 0 || obs.distance - lastValidDist >= minSpacingFeet)) {
      spaced.push(obs);
      lastValidDist = obs.distance;
    }
  }
  return spaced;
}

/**
 * Jumpable path-obstacle spawning is intentionally paused across ALL levels while
 * paths remain uncluttered and the exploratory/path-based arena designs are being
 * finalized. Bushes are always non-blocking scenic elements, while all jumping,
 * collision, and proximity-beep functions remain intact for future implementation.
 */
export const JUMPABLE_OBSTACLE_SPAWNING_ENABLED = false;

export function generateObstacles(area: string, length: number): Obstacle[] {
  if (!JUMPABLE_OBSTACLE_SPAWNING_ENABLED) {
    void area;
    void length;
    return [];
  }

  const obstacles: Obstacle[] = [];
  const minSpacing = Math.ceil(MIN_PATH_OBSTACLE_SPACING_FEET); // 985 ft (>= 300m)

  if (CourseGraphEngine.hasDistanceSpine(area) || area === 'Do_You_Remember_This') {
    const totalLen = CourseGraphEngine.getTrackLengthFeet(area) ?? length;
    let currentDist = minSpacing;
    let idx = 0;
    while (currentDist < totalLen - minSpacing) {
      obstacles.push({
        id: `path-obs-${idx}`,
        type: idx % 2 === 0 ? 'Rock' : 'Wheat',
        distance: currentDist,
        isJumped: false
      });
      idx++;
      currentDist += 1200 + (idx * 137) % 600;
    }
    return enforceMinimumPathObstacleSpacing(obstacles);
  }
  
  if (area === 'HedgePath') {
    // Experimental Canary Build: Minimum 300m (984.252ft -> 985ft), 400m (1312ft), 800m (2624ft)
    const distances = [minSpacing, 1312, 2624];
    let currentDist = minSpacing; // Start at >= 300m from origin
    for (let i = 0; i < 22; i++) {
      if (i > 0) {
        const step = distances[Math.floor(Math.random() * distances.length)];
        currentDist += Math.max(minSpacing, step);
      }
      if (currentDist < length) {
        obstacles.push({
          id: `bush-${i}`,
          type: 'Bush',
          distance: currentDist,
          isJumped: false
        });
      }
    }
  } else if (area === 'RastafariCave') {
    // Long rocks, 800m min distance (exceeds 300m minimum)
    let currentDist = 800 * METERS_TO_FEET; // 2624.672ft
    for (let i = 0; i < 10; i++) {
      obstacles.push({
        id: `rock-${i}`,
        type: 'Rock',
        distance: currentDist,
        isJumped: false
      });
      currentDist += Math.max(minSpacing, (800 + Math.random() * 400) * METERS_TO_FEET);
      if (currentDist >= length) break;
    }
  } else if (area === 'Overpass') {
    // Fallen wheat spaced well above 300m minimum
    let currentDist = Math.max(1000, minSpacing);
    for (let i = 0; i < 5; i++) {
      obstacles.push({
        id: `wheat-${i}`,
        type: 'Wheat',
        distance: currentDist,
        isJumped: false
      });
      currentDist += Math.max(minSpacing, 2000 + Math.random() * 1000);
      if (currentDist >= length) break;
    }
  }
  
  return enforceMinimumPathObstacleSpacing(obstacles);
}

export function checkObstacleCollision(state: GameState, obstacles: Obstacle[]): { collision: boolean, obstacle: Obstacle | null } {
  const currentDist = CourseGraphEngine.hasDistanceSpine(state.area) ? (state.pathDistanceFeet ?? 0) : state.gridY;
  const range = 10; // Reduced from 20ft to 10ft (20ft total size) for more forgiving clearing
  
  for (const obstacle of obstacles) {
    if (!obstacle.isJumped && Math.abs(currentDist - obstacle.distance) < range) {
      if (state.isJumping) {
        return { collision: false, obstacle };
      } else {
        return { collision: true, obstacle };
      }
    }
  }
  
  return { collision: false, obstacle: null };
}

export function getObstacleBeepInterval(state: GameState, obstacles: Obstacle[]): number | null {
  const currentDist = CourseGraphEngine.hasDistanceSpine(state.area) ? (state.pathDistanceFeet ?? 0) : state.gridY;
  const nextObstacle = obstacles.find(o => !o.isJumped && o.distance > currentDist);
  
  if (!nextObstacle) return null;
  
  const distToObstacle = nextObstacle.distance - currentDist;
  
  // Beep frequency increases as we get closer
  if (distToObstacle < 100) return 100;
  if (distToObstacle < 300) return 300;
  if (distToObstacle < 600) return 600;
  
  return null;
}
