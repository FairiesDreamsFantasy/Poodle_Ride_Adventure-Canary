import { ArenaTemplateArchetype } from '../Types';
import { AI_GENERATED_AD_BREAK_INTERVAL_LEVELS } from '../../../Tier';

/**
 * src/System/AI/External/Gemini/Arena/Template/Calibrations/index.ts
 *
 * Canary Edition Scientific Calibration Profiles & Archetype Templates for AI-Generated Arenas.
 * Governs dimensional scaling, castle/garden/fantasy acoustic bounds, 300m path spacing,
 * and the 8-level interstitial ad break cadence for AI-Generated gameplay.
 */

export interface ArenaCalibrationProfile {
  id: string;
  label: string;
  targetCategories: readonly string[];
  minWidthFeet: number;
  maxWidthFeet: number;
  minLengthFeet: number;
  maxLengthFeet: number;
  minPathObstacleSpacingMeters: number;
  adBreakIntervalLevels: number;
  reverbDecayRangeSec: [number, number];
  defaultRenderPipelineFree: 'procedural';
  defaultSoundPipelineFree: 'procedural';
  paidTierEnhancements: readonly ('mp3_sound_system' | 'mp4_style_graphics')[];
}

export const ARENA_CALIBRATION_PROFILES: Readonly<Record<string, ArenaCalibrationProfile>> = {
  Castles: {
    id: 'cal_castles',
    label: 'Royal Castles & Citadels Calibration',
    targetCategories: ['Castles'],
    minWidthFeet: 1200,
    maxWidthFeet: 2800,
    minLengthFeet: 1200,
    maxLengthFeet: 6400,
    minPathObstacleSpacingMeters: 300,
    adBreakIntervalLevels: AI_GENERATED_AD_BREAK_INTERVAL_LEVELS,
    reverbDecayRangeSec: [0.85, 1.85],
    defaultRenderPipelineFree: 'procedural',
    defaultSoundPipelineFree: 'procedural',
    paidTierEnhancements: ['mp3_sound_system', 'mp4_style_graphics'],
  },
  Gardens: {
    id: 'cal_gardens',
    label: 'Botanical & Fantasy Gardens Calibration',
    targetCategories: ['Garden'],
    minWidthFeet: 1400,
    maxWidthFeet: 2600,
    minLengthFeet: 1200,
    maxLengthFeet: 5800,
    minPathObstacleSpacingMeters: 300,
    adBreakIntervalLevels: AI_GENERATED_AD_BREAK_INTERVAL_LEVELS,
    reverbDecayRangeSec: [0.35, 0.72],
    defaultRenderPipelineFree: 'procedural',
    defaultSoundPipelineFree: 'procedural',
    paidTierEnhancements: ['mp3_sound_system', 'mp4_style_graphics'],
  },
  Fantasy_Sanctuaries: {
    id: 'cal_fantasy_sanctuaries',
    label: 'Colorful Fantasy Sanctuaries Calibration',
    targetCategories: ['Fiction', 'Calibrations', 'Sky'],
    minWidthFeet: 1600,
    maxWidthFeet: 3000,
    minLengthFeet: 1400,
    maxLengthFeet: 3600,
    minPathObstacleSpacingMeters: 300,
    adBreakIntervalLevels: AI_GENERATED_AD_BREAK_INTERVAL_LEVELS,
    reverbDecayRangeSec: [0.48, 1.25],
    defaultRenderPipelineFree: 'procedural',
    defaultSoundPipelineFree: 'procedural',
    paidTierEnhancements: ['mp3_sound_system', 'mp4_style_graphics'],
  },
};

export const CALIBRATION_TEMPLATES: ArenaTemplateArchetype[] = [
  {
    id: 'calibration_castle_garden_hybrid',
    name: 'Royal Castle-Garden Terrace Calibration',
    category: 'Calibrations',
    subcategory: 'Castle-Garden Hybrid',
    renderStyle: 'Hybrid',
    movementMode: 'Hybrid',
    dimensions: { width: 2200, height: 1800 },
    isOutdoor: true,
    material: 'Marble',
    primarySurfaceId: 'marble',
    substrateSurfaceId: 'grass',
    substrateCoupling: 0.22,
    themePhrase: 'Calibrated fairytale castle terrace seamlessly opening into vibrant terraced gardens and rainbow fountains',
    surfaceType: 'sun-warmed castle marble interwoven with blooming garden turf',
    acoustics: { reverbDecaySec: 0.96, helmholtzHz: 138, absorptionAlpha: 0.30, dopplerFactor: 0.99 },
    visuals: {
      fogDensity: 0.015,
      skyColor: '#5E35B1',
      horizonColor: '#FFD54F',
      scenery: ['castle_garden_gate', 'prism_fountain', 'rose_colonnade', 'floating_lanterns'],
      ambientLight: 0.95,
    },
    narrativeSeed: 'Precision-calibrated castle and garden convergence balancing stone resonance with soft botanical absorption.',
  },
  {
    id: 'calibration_fantasy_prism_sanctuary',
    name: 'Prismatic Starlight Pavilion Calibration',
    category: 'Calibrations',
    subcategory: 'Fantasy Sanctuary',
    renderStyle: 'Rainbow',
    movementMode: 'Exploratory',
    dimensions: { width: 2000, height: 1600 },
    isOutdoor: true,
    material: 'CeramicTile',
    primarySurfaceId: 'ceramic_tile',
    substrateSurfaceId: 'stone',
    substrateCoupling: 0.18,
    themePhrase: 'Vibrant colorful fantasy sanctuary with rainbow ceramic mosaic plazas, pastel crystal spires, and chime canopies',
    surfaceType: 'iridescent glazed ceramic mosaic over acoustic stone',
    acoustics: { reverbDecaySec: 0.78, helmholtzHz: 160, absorptionAlpha: 0.32, dopplerFactor: 0.99 },
    visuals: {
      fogDensity: 0.013,
      skyColor: '#00ACC1',
      horizonColor: '#FF80AB',
      scenery: ['rainbow_mosaic_plaza', 'crystal_chime_canopy', 'starlight_obelisks'],
      ambientLight: 0.97,
    },
    narrativeSeed: 'Canary calibration benchmark arena uniting vivid fantasy palettes with clean 64-bit procedural acoustics.',
  },
];
