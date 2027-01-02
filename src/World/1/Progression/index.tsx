/**
 * src/World/1/Progression/index.tsx
 *
 * Imprint: Fairies Dreams & Fantasy
 * World 1 (Levels 1-24) Progression, Metadata Blueprint, Bidirectional Gate Transitions & Auto-Advance Engine.
 */

import type { Direction } from '@/src/types';
import type { Area } from '@/src/System/Engine/Core/Types/Areas';
import { WORLD_1_LEVEL_LINEUP, getWorld1LevelEntry } from '@/src/World/1/Levels';
import type { WorldLevelEntry } from '@/src/World/General';

export const WORLD_1_EIGHT_CARDINAL_TOUR_BEARINGS: readonly number[] = [
  90,  // East
  45,  // Northeast
  0,   // North
  315, // Northwest
  270, // West
  225, // Southwest
  180, // South
  135, // Southeast
  90,  // East (Final Gate approach)
];

export function computeWorld1PathZoneMetrics(
  levelNumber: number,
  areaId?: string
): {
  lengthFeet: number;
  startZoneLength: number;
  goalZoneStart: number;
} {
  if (areaId === 'Do_You_Remember_This') {
    return {
      lengthFeet: 15000,
      startZoneLength: 750,
      goalZoneStart: 14250,
    };
  }
  if (areaId === 'Rainbow_Crystal_Pathway') {
    return {
      lengthFeet: 9000,
      startZoneLength: 600,
      goalZoneStart: 8400,
    };
  }
  if (areaId === 'Starlight_Ribbon_Causeway') {
    return {
      lengthFeet: 9500,
      startZoneLength: 600,
      goalZoneStart: 8900,
    };
  }
  if (areaId === 'Sunburst_Prism_Boardwalk') {
    return {
      lengthFeet: 10000,
      startZoneLength: 600,
      goalZoneStart: 9400,
    };
  }
  if (areaId === 'Amethyst_Cloud_Viaduct') {
    return {
      lengthFeet: 10500,
      startZoneLength: 600,
      goalZoneStart: 9900,
    };
  }
  const lengthFeet = 8000 + levelNumber * 500;
  const startZoneLength = 600;
  return {
    lengthFeet,
    startZoneLength,
    goalZoneStart: lengthFeet - startZoneLength,
  };
}

export function getWorld1PathInitialBearing(
  levelNumber: number,
  areaId?: string
): {
  bearingDeg: number;
  direction: Direction;
} {
  if (areaId === 'Do_You_Remember_This' || areaId === 'Rainbow_Crystal_Pathway') {
    return { bearingDeg: 90, direction: 'East' };
  }
  const bearingDeg = WORLD_1_EIGHT_CARDINAL_TOUR_BEARINGS[levelNumber % 8] ?? 90;
  const map: Record<number, Direction> = {
    0: 'North',
    45: 'Northeast',
    90: 'East',
    135: 'Southeast',
    180: 'South',
    225: 'Southwest',
    270: 'West',
    315: 'Northwest',
  };
  return { bearingDeg, direction: map[bearingDeg] ?? 'East' };
}

export interface World1ArenaBlueprint {
  levelNumber: number;
  areaId: Area;
  name: string;
  arenaStyle: 'exploratory' | 'path-based';
  width: number;
  height: number;
  lengthFeet: number;
  startZoneLength?: number;
  goalZoneStart?: number;
  material: 'Hardwood' | 'Grass' | 'Carpet' | 'Stone' | 'Dirt' | 'Concrete' | 'CeramicTile' | 'Marble' | 'Rug';
  surfaceId: string;
  isOutdoor: boolean;
  spawnX: number;
  spawnY: number;
  spawnDirection: Direction;
  spawnRotation: number;
  ambienceTheme:
    | 'wind_courtyard'
    | 'botanical_garden'
    | 'water_plaza'
    | 'meadow_breeze'
    | 'glass_chimes'
    | 'fountain_plaza'
    | 'cypress_wind'
    | 'conservatory'
    | 'mirror_courtyard'
    | 'grand_finale'
    | 'path_wind_bushes';
  primaryColor: string;
  accentColor: string;
  northGateWidthFeet: number;
}

const EXPLORATORY_SPECS_BY_AREA: Readonly<
  Record<string, Omit<World1ArenaBlueprint, 'levelNumber' | 'areaId' | 'name' | 'arenaStyle'>>
> = {
  Fairy_Blossom_Castle_Courtyard: {
    width: 1000,
    height: 1000,
    lengthFeet: 1000,
    material: 'Marble',
    surfaceId: 'marble',
    isOutdoor: true,
    spawnX: 500,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'fountain_plaza',
    primaryColor: '#E0BBE4',
    accentColor: '#FF4081',
    northGateWidthFeet: 96,
  },
  Emerald_Lantern_Garden: {
    width: 1100,
    height: 1100,
    lengthFeet: 1100,
    material: 'Grass',
    surfaceId: 'grass',
    isOutdoor: true,
    spawnX: 550,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'botanical_garden',
    primaryColor: '#1B8A5A',
    accentColor: '#FFD166',
    northGateWidthFeet: 96,
  },
  World_1_Level_2: {
    width: 800,
    height: 800,
    lengthFeet: 800,
    material: 'Stone',
    surfaceId: 'cobblestone',
    isOutdoor: true,
    spawnX: 400,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'wind_courtyard',
    primaryColor: '#D7CCC8',
    accentColor: '#FFD54F',
    northGateWidthFeet: 80,
  },
  World_1_Level_4: {
    width: 1000,
    height: 1000,
    lengthFeet: 1000,
    material: 'Grass',
    surfaceId: 'grass',
    isOutdoor: true,
    spawnX: 500,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'botanical_garden',
    primaryColor: '#2E7D32',
    accentColor: '#A5D6A7',
    northGateWidthFeet: 80,
  },
  World_1_Level_6: {
    width: 1100,
    height: 1100,
    lengthFeet: 1100,
    material: 'Stone',
    surfaceId: 'stone',
    isOutdoor: true,
    spawnX: 550,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'water_plaza',
    primaryColor: '#0288D1',
    accentColor: '#81D4FA',
    northGateWidthFeet: 80,
  },
  World_1_Level_8: {
    width: 1200,
    height: 1200,
    lengthFeet: 1200,
    material: 'Grass',
    surfaceId: 'grass',
    isOutdoor: true,
    spawnX: 600,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'meadow_breeze',
    primaryColor: '#558B2F',
    accentColor: '#DCE775',
    northGateWidthFeet: 80,
  },
  World_1_Level_10: {
    width: 1000,
    height: 1000,
    lengthFeet: 1000,
    material: 'CeramicTile',
    surfaceId: 'ceramic_tile',
    isOutdoor: false,
    spawnX: 500,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'glass_chimes',
    primaryColor: '#37474F',
    accentColor: '#80DEEA',
    northGateWidthFeet: 80,
  },
  World_1_Level_12: {
    width: 1200,
    height: 1200,
    lengthFeet: 1200,
    material: 'Marble',
    surfaceId: 'marble',
    isOutdoor: true,
    spawnX: 600,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'fountain_plaza',
    primaryColor: '#1565C0',
    accentColor: '#90CAF9',
    northGateWidthFeet: 80,
  },
  World_1_Level_14: {
    width: 1300,
    height: 1300,
    lengthFeet: 1300,
    material: 'Grass',
    surfaceId: 'grass',
    isOutdoor: true,
    spawnX: 650,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'cypress_wind',
    primaryColor: '#1B5E20',
    accentColor: '#81C784',
    northGateWidthFeet: 80,
  },
  World_1_Level_16: {
    width: 1200,
    height: 1200,
    lengthFeet: 1200,
    material: 'CeramicTile',
    surfaceId: 'ceramic_tile',
    isOutdoor: true,
    spawnX: 600,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'conservatory',
    primaryColor: '#F57F17',
    accentColor: '#FFE082',
    northGateWidthFeet: 80,
  },
  World_1_Level_18: {
    width: 1400,
    height: 1400,
    lengthFeet: 1400,
    material: 'Stone',
    surfaceId: 'stone',
    isOutdoor: true,
    spawnX: 700,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'mirror_courtyard',
    primaryColor: '#212121',
    accentColor: '#B39DDB',
    northGateWidthFeet: 80,
  },
  World_1_Level_20: {
    width: 1600,
    height: 1600,
    lengthFeet: 1600,
    material: 'Marble',
    surfaceId: 'marble',
    isOutdoor: true,
    spawnX: 800,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'grand_finale',
    primaryColor: '#4A148C',
    accentColor: '#FFD700',
    northGateWidthFeet: 100,
  },
  Sapphire_Lotus_Sanctuary: {
    width: 1200,
    height: 1200,
    lengthFeet: 1200,
    material: 'Marble',
    surfaceId: 'marble',
    isOutdoor: true,
    spawnX: 600,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'water_plaza',
    primaryColor: '#0288D1',
    accentColor: '#F48FB1',
    northGateWidthFeet: 96,
  },
  Golden_Amber_Meadow: {
    width: 1250,
    height: 1250,
    lengthFeet: 1250,
    material: 'Grass',
    surfaceId: 'grass',
    isOutdoor: true,
    spawnX: 625,
    spawnY: 24,
    spawnDirection: 'North',
    spawnRotation: 0,
    ambienceTheme: 'meadow_breeze',
    primaryColor: '#F9A825',
    accentColor: '#66BB6A',
    northGateWidthFeet: 96,
  },
};

export const WORLD_1_ARENA_BLUEPRINTS: readonly World1ArenaBlueprint[] = WORLD_1_LEVEL_LINEUP.map((entry) => {
  if (entry.arenaStyle === 'path-based') {
    const areaId = entry.entryArea as Area;
    const { lengthFeet, startZoneLength, goalZoneStart } = computeWorld1PathZoneMetrics(entry.levelNumber, areaId);
    const { bearingDeg, direction } = getWorld1PathInitialBearing(entry.levelNumber, areaId);
    const isStoneOrBrick =
      areaId === 'Rainbow_Crystal_Pathway' ||
      areaId === 'Starlight_Ribbon_Causeway' ||
      areaId === 'Amethyst_Cloud_Viaduct' ||
      areaId === 'World_1_Level_11' ||
      areaId === 'World_1_Level_15';
    const isWood =
      areaId === 'Sunburst_Prism_Boardwalk' ||
      areaId === 'World_1_Level_5' ||
      areaId === 'World_1_Level_9' ||
      areaId === 'World_1_Level_13';

    const material: World1ArenaBlueprint['material'] =
      areaId === 'Do_You_Remember_This'
        ? 'Concrete'
        : isStoneOrBrick
        ? 'Stone'
        : isWood
        ? 'Hardwood'
        : 'Dirt';
    const surfaceId =
      areaId === 'Do_You_Remember_This'
        ? 'asphalt'
        : isStoneOrBrick
        ? 'cobblestone'
        : isWood
        ? 'hardwood'
        : 'dirt';

    return {
      levelNumber: entry.levelNumber,
      areaId,
      name: entry.name,
      arenaStyle: 'path-based',
      width: 15,
      height: lengthFeet,
      lengthFeet,
      startZoneLength,
      goalZoneStart,
      material,
      surfaceId,
      isOutdoor: true,
      spawnX: 0,
      spawnY: 200,
      spawnDirection: direction,
      spawnRotation: bearingDeg,
      ambienceTheme: 'path_wind_bushes',
      primaryColor:
        areaId === 'Rainbow_Crystal_Pathway'
          ? '#7C4DFF'
          : areaId === 'Starlight_Ribbon_Causeway'
          ? '#1E88E5'
          : areaId === 'Sunburst_Prism_Boardwalk'
          ? '#FF7043'
          : areaId === 'Amethyst_Cloud_Viaduct'
          ? '#7B2CBF'
          : areaId === 'World_1_Level_3'
          ? '#2E7D32'
          : areaId === 'World_1_Level_7'
          ? '#B71C1C'
          : '#6D4C41',
      accentColor:
        areaId === 'Rainbow_Crystal_Pathway'
          ? '#FF4081'
          : areaId === 'Amethyst_Cloud_Viaduct'
          ? '#E0AAFF'
          : '#FFEA00',
      northGateWidthFeet: 15,
    };
  }

  const spec = EXPLORATORY_SPECS_BY_AREA[entry.entryArea] ?? EXPLORATORY_SPECS_BY_AREA.World_1_Level_2;
  return {
    levelNumber: entry.levelNumber,
    areaId: entry.entryArea as Area,
    name: entry.name,
    arenaStyle: 'exploratory',
    ...spec,
  };
});

const BLUEPRINT_BY_AREA = new Map<string, World1ArenaBlueprint>(
  WORLD_1_ARENA_BLUEPRINTS.map((bp) => [bp.areaId, bp])
);

export function getWorld1BlueprintByArea(areaId: string): World1ArenaBlueprint | undefined {
  return BLUEPRINT_BY_AREA.get(areaId);
}

export function isWorld1ExploratoryArea(areaId: string): boolean {
  const bp = BLUEPRINT_BY_AREA.get(areaId);
  return Boolean(bp && bp.arenaStyle === 'exploratory');
}

export function isWorld1PathArea(areaId: string): boolean {
  const bp = BLUEPRINT_BY_AREA.get(areaId);
  return Boolean(bp && bp.arenaStyle === 'path-based');
}

export interface World1ProgressionTransition {
  fromArea: string;
  fromLevelNumber: number;
  nextArea: Area;
  nextWorldNumber: number;
  nextLevelNumber: number;
  nextEntry?: WorldLevelEntry;
  nextX: number;
  nextY: number;
  nextRotation: number;
  nextDirection: Direction;
  pathDistanceFeet: number;
  isStrafingEnabled: boolean;
  arrowKeyTurningMode: 'FourDirection' | 'EightDirection' | 'Full360';
  msg: string;
}

export function resolveWorld1GoalGateAdvance(currentArea: string): World1ProgressionTransition | null {
  const currentBp = BLUEPRINT_BY_AREA.get(currentArea);
  if (!currentBp) return null;

  const nextLevelNumber = currentBp.levelNumber + 1;
  const nextEntry = getWorld1LevelEntry(nextLevelNumber);

  if (!nextEntry) {
    return {
      fromArea: currentArea,
      fromLevelNumber: currentBp.levelNumber,
      nextArea: 'SelectorHouse',
      nextWorldNumber: 0,
      nextLevelNumber: 0,
      nextX: 1975,
      nextY: 1000,
      nextRotation: 270,
      nextDirection: 'West',
      pathDistanceFeet: 0,
      isStrafingEnabled: false,
      arrowKeyTurningMode: 'Full360',
      msg: `Grand Finale Complete! Returning through the Portal Gate to Selector House.`,
    };
  }

  const nextBp = BLUEPRINT_BY_AREA.get(nextEntry.entryArea);
  const isNextPath = nextEntry.arenaStyle === 'path-based';
  const gateVerb =
    currentBp.arenaStyle === 'path-based'
      ? `You ride through the Goal Gate of Level ${currentBp.levelNumber} (${currentBp.name})!`
      : `You step through the North Portal Gate of Level ${currentBp.levelNumber} (${currentBp.name})!`;

  return {
    fromArea: currentArea,
    fromLevelNumber: currentBp.levelNumber,
    nextArea: nextEntry.entryArea as Area,
    nextWorldNumber: 1,
    nextLevelNumber: nextEntry.levelNumber,
    nextEntry,
    nextX: nextBp?.spawnX ?? (isNextPath ? 0 : 400),
    nextY: nextBp?.spawnY ?? (isNextPath ? 0 : 24),
    nextRotation: nextBp?.spawnRotation ?? (isNextPath ? 90 : 0),
    nextDirection: nextBp?.spawnDirection ?? (isNextPath ? 'East' : 'North'),
    pathDistanceFeet: 0,
    isStrafingEnabled: isNextPath,
    arrowKeyTurningMode: 'Full360',
    msg: `${gateVerb} Advancing automatically to World 1, Level ${nextEntry.levelNumber}: ${nextEntry.name} (${nextEntry.arenaStyle === 'exploratory' ? 'Exploratory Arena' : 'Path-Based Course'}).`,
  };
}

/**
 * Resolves stepping backward through the Start / South return gate of any World 1 arena
 * so players never encounter a pseudoscientific dead-end wall.
 */
export function resolveWorld1StartGateReturn(currentArea: string): World1ProgressionTransition | null {
  const currentBp = BLUEPRINT_BY_AREA.get(currentArea);
  if (!currentBp) return null;

  if (currentBp.levelNumber <= 1) {
    return {
      fromArea: currentArea,
      fromLevelNumber: currentBp.levelNumber,
      nextArea: 'SelectorHouse',
      nextWorldNumber: 0,
      nextLevelNumber: 0,
      nextX: 1970,
      nextY: 1000,
      nextRotation: 270,
      nextDirection: 'West',
      pathDistanceFeet: 0,
      isStrafingEnabled: false,
      arrowKeyTurningMode: 'Full360',
      msg: `You ride back through the East Gate and return to Selector House.`,
    };
  }

  const prevLevelNumber = currentBp.levelNumber - 1;
  const prevEntry = getWorld1LevelEntry(prevLevelNumber);
  if (!prevEntry) return null;

  const prevBp = BLUEPRINT_BY_AREA.get(prevEntry.entryArea);
  const isPrevPath = prevEntry.arenaStyle === 'path-based';
  const prevDistance = isPrevPath ? Math.max(0, (prevBp?.lengthFeet ?? 9000) - 24) : 0;

  return {
    fromArea: currentArea,
    fromLevelNumber: currentBp.levelNumber,
    nextArea: prevEntry.entryArea as Area,
    nextWorldNumber: 1,
    nextLevelNumber: prevEntry.levelNumber,
    nextEntry: prevEntry,
    nextX: isPrevPath ? prevDistance : Math.round((prevBp?.width ?? 1000) / 2),
    nextY: isPrevPath ? 200 : Math.max(24, (prevBp?.height ?? 1000) - 48),
    nextRotation: prevBp?.spawnRotation ?? (isPrevPath ? 270 : 180),
    nextDirection: isPrevPath ? 'West' : 'South',
    pathDistanceFeet: prevDistance,
    isStrafingEnabled: isPrevPath,
    arrowKeyTurningMode: 'Full360',
    msg: `Returning to World 1, Level ${prevEntry.levelNumber}: ${prevEntry.name}.`,
  };
}
