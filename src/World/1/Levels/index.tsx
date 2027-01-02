import { WorldLevelEntry } from '@/src/World/General';

/**
 * Data-driven World 1 arena lineup.
 * Fantasy signature arenas occupy Levels 1-4 (starting directly East from SelectorHouse),
 * followed by Do_You_Remember_This (Level 5) and Levels 6-24 alternating exploratory
 * plazas and 3-lane arc-distance spline courses without hardcoded per-level boilerplate.
 */
interface ClassicLevelSeed {
  offsetNumber: number;
  entryArea: string;
  name: string;
  arenaStyle: 'path-based' | 'exploratory';
  description: string;
}

const CLASSIC_WORLD_1_SEEDS: readonly ClassicLevelSeed[] = [
  {
    offsetNumber: 1,
    entryArea: 'Do_You_Remember_This',
    name: 'Do You Remember This',
    arenaStyle: 'path-based',
    description: '15,000-foot 8-cardinal memory course honoring childhood paths, neighborhoods, and the 28-color ceramic border.',
  },
  {
    offsetNumber: 2,
    entryArea: 'World_1_Level_2',
    name: 'Sunlit Courtyard Arena',
    arenaStyle: 'exploratory',
    description: 'Exploratory cobblestone courtyard bathed in cool wind and sunlit golden stone arches.',
  },
  {
    offsetNumber: 3,
    entryArea: 'World_1_Level_3',
    name: 'Whispering Pine Trail',
    arenaStyle: 'path-based',
    description: 'Sweeping multi-turn 3-lane forest trail wound past pine glades and mossy boulders.',
  },
  {
    offsetNumber: 4,
    entryArea: 'World_1_Level_4',
    name: 'Botanical Wind Sanctuary',
    arenaStyle: 'exploratory',
    description: 'Open botanical garden sanctuary with rustling canopies and a North Portal Gate.',
  },
  {
    offsetNumber: 5,
    entryArea: 'World_1_Level_5',
    name: 'Amber Boardwalk Sprint',
    arenaStyle: 'path-based',
    description: 'Elevated amber hardwood promenade spanning eight smooth cardinal sweeps.',
  },
  {
    offsetNumber: 6,
    entryArea: 'World_1_Level_6',
    name: 'Sapphire Tide Plaza',
    arenaStyle: 'exploratory',
    description: 'Luminous blue stone water plaza rippling under gentle coastal breezes.',
  },
  {
    offsetNumber: 7,
    entryArea: 'World_1_Level_7',
    name: 'Crimson Canyon Switchback',
    arenaStyle: 'path-based',
    description: 'Red sandstone rim switchback path circling wind-carved mesas.',
  },
  {
    offsetNumber: 8,
    entryArea: 'World_1_Level_8',
    name: 'Sunburst Meadow Field',
    arenaStyle: 'exploratory',
    description: 'Expansive 1,200-foot wildflower meadow arena with unobstructed roaming terrain.',
  },
  {
    offsetNumber: 9,
    entryArea: 'World_1_Level_9',
    name: 'Cedar Canopy Causeway',
    arenaStyle: 'path-based',
    description: 'Shaded hardwood treetop causeway gliding cleanly through 360-degree bends.',
  },
  {
    offsetNumber: 10,
    entryArea: 'World_1_Level_10',
    name: 'Crystal Chimes Atrium',
    arenaStyle: 'exploratory',
    description: 'Resonant indoor ceramic-tile atrium lined with translucent glass chimes.',
  },
  {
    offsetNumber: 11,
    entryArea: 'World_1_Level_11',
    name: 'Azure Cobble Promenade',
    arenaStyle: 'path-based',
    description: 'Polished cobblestone ridge path overlooking distant valley spires.',
  },
  {
    offsetNumber: 12,
    entryArea: 'World_1_Level_12',
    name: 'Royal Fountain Terrace',
    arenaStyle: 'exploratory',
    description: 'Grand marble fountain terrace shimmering beneath open palace skies.',
  },
  {
    offsetNumber: 13,
    entryArea: 'World_1_Level_13',
    name: 'Teak Bridge Expedition',
    arenaStyle: 'path-based',
    description: 'Long-span teakwood bridge course turning smoothly through eight cardinal vectors.',
  },
  {
    offsetNumber: 14,
    entryArea: 'World_1_Level_14',
    name: 'Cypress Horizon Lawn',
    arenaStyle: 'exploratory',
    description: 'Towering cypress enclosure spanning 1,300 feet of fresh green turf.',
  },
  {
    offsetNumber: 15,
    entryArea: 'World_1_Level_15',
    name: 'Starstone Archway Track',
    arenaStyle: 'path-based',
    description: 'Carved starstone boulevard engineered for full-speed 3-lane precision rides.',
  },
  {
    offsetNumber: 16,
    entryArea: 'World_1_Level_16',
    name: 'Amber Sun Conservatory',
    arenaStyle: 'exploratory',
    description: 'Warm golden ceramic conservatory filled with tropical light.',
  },
  {
    offsetNumber: 17,
    entryArea: 'World_1_Level_17',
    name: 'velvet Earth Ribbon',
    arenaStyle: 'path-based',
    description: '16,500-foot cross-country dirt ribbon testing gait control across undulating turns.',
  },
  {
    offsetNumber: 18,
    entryArea: 'World_1_Level_18',
    name: 'Twilight Mirror Courtyard',
    arenaStyle: 'exploratory',
    description: 'Moonlit obsidian-and-amethyst stone courtyard reflecting distant stars.',
  },
  {
    offsetNumber: 19,
    entryArea: 'World_1_Level_19',
    name: 'Crown Crest Marathon',
    arenaStyle: 'path-based',
    description: '17,500-foot championship earth-and-stone course approaching the World 1 summit.',
  },
  {
    offsetNumber: 20,
    entryArea: 'World_1_Level_20',
    name: 'Grand Finale Sovereign Plaza',
    arenaStyle: 'exploratory',
    description: '1,600-foot marble finale plaza with golden portal gates returning victoriously to Selector House.',
  },
  {
    offsetNumber: 21,
    entryArea: 'Sunburst_Prism_Boardwalk',
    name: 'Sunburst Prism Boardwalk',
    arenaStyle: 'path-based',
    description: '10,000-foot sunlit coastal prism boardwalk with coral archways, turquoise ocean waves, and 3 luminous lanes.',
  },
  {
    offsetNumber: 22,
    entryArea: 'Sapphire_Lotus_Sanctuary',
    name: 'Sapphire Lotus Sanctuary',
    arenaStyle: 'exploratory',
    description: '1,200-foot tranquil sapphire marble sanctuary centered around a glowing lotus pond and North Portal Gate.',
  },
  {
    offsetNumber: 23,
    entryArea: 'Amethyst_Cloud_Viaduct',
    name: 'Amethyst Cloud Viaduct',
    arenaStyle: 'path-based',
    description: '10,500-foot violet twilight sky-bridge viaduct lined with crescent arches and floating amethyst lanterns.',
  },
  {
    offsetNumber: 24,
    entryArea: 'Golden_Amber_Meadow',
    name: 'Golden Amber Meadow',
    arenaStyle: 'exploratory',
    description: '1,250-foot sunlit golden-amber wildflower meadow with drifting pollen sparkles and a return gate to Selector House.',
  },
];

export const WORLD_1_FANTASY_LEVEL_1_ENTRY: WorldLevelEntry = {
  worldNumber: 1,
  levelNumber: 1,
  id: 'World_1_Fantasy_Level_1',
  name: 'Rainbow Crystal Pathway',
  arenaStyle: 'path-based',
  entryArea: 'Rainbow_Crystal_Pathway',
  description:
    'World 1, Level 1: Prismatic 9,000-foot fantasy crystal cobblestone path-based arena with rainbow sky ribbons and floating fairy lanterns.',
  selectorGate: 'East',
};

export const WORLD_1_FANTASY_LEVEL_2_ENTRY: WorldLevelEntry = {
  worldNumber: 1,
  levelNumber: 2,
  id: 'World_1_Fantasy_Level_2',
  name: 'Fairy Blossom Castle Courtyard',
  arenaStyle: 'exploratory',
  entryArea: 'Fairy_Blossom_Castle_Courtyard',
  description:
    'World 1, Level 2: Colorful fairytale castle courtyard with pastel-gold turrets, stained-glass rose arches, and an animated starlight fountain.',
};

export const WORLD_1_FANTASY_LEVEL_3_ENTRY: WorldLevelEntry = {
  worldNumber: 1,
  levelNumber: 3,
  id: 'World_1_Fantasy_Level_3',
  name: 'Starlight Ribbon Causeway',
  arenaStyle: 'path-based',
  entryArea: 'Starlight_Ribbon_Causeway',
  description:
    'World 1, Level 3: Luminous 9,500-foot celestial aurora causeway suspended over pastel clouds with festival banners.',
};

export const WORLD_1_FANTASY_LEVEL_4_ENTRY: WorldLevelEntry = {
  worldNumber: 1,
  levelNumber: 4,
  id: 'World_1_Fantasy_Level_4',
  name: 'Emerald Lantern Garden',
  arenaStyle: 'exploratory',
  entryArea: 'Emerald_Lantern_Garden',
  description:
    'World 1, Level 4: Enchanted emerald fantasy garden with glowing amber fairy lanterns, rainbow stepping-stone rings, and a crystal brook.',
};

const CLASSIC_WORLD_1_ENTRIES: WorldLevelEntry[] = CLASSIC_WORLD_1_SEEDS.map((seed) => ({
  worldNumber: 1,
  levelNumber: seed.offsetNumber + 4,
  id: `World_1_Level_${seed.offsetNumber + 4}`,
  name: seed.name,
  arenaStyle: seed.arenaStyle,
  entryArea: seed.entryArea,
  description: seed.description,
}));

export const WORLD_1_LEVEL_LINEUP: WorldLevelEntry[] = [
  WORLD_1_FANTASY_LEVEL_1_ENTRY,
  WORLD_1_FANTASY_LEVEL_2_ENTRY,
  WORLD_1_FANTASY_LEVEL_3_ENTRY,
  WORLD_1_FANTASY_LEVEL_4_ENTRY,
  ...CLASSIC_WORLD_1_ENTRIES,
];

export function getWorld1LevelEntry(levelNumber: number): WorldLevelEntry | undefined {
  return WORLD_1_LEVEL_LINEUP.find((entry) => entry.levelNumber === levelNumber);
}
