import { isInterstitialAdExemptDistro } from '@/src/System/Utilities/offlineDistro';
import { getWorld1BlueprintByArea } from '@/src/World/1/Progression';

export type InterstitialLevelTheme = 'Level0' | 'Level1' | 'Level2' | 'Default';
export type PreGameplayAdTrigger = 'RIDE_NOW' | 'RESTART';

export interface InterstitialTransitionContext {
  fromArea: string;
  toArea: string;
  isLevelComplete?: boolean;
  isCourseTransition?: boolean;
  fromLevelNumber?: number;
  toLevelNumber?: number;
}

export interface InterstitialAdDecision {
  shouldShowAd: boolean;
  levelTheme: InterstitialLevelTheme;
  targetAdLevel: number;
  reason:
    | 'OFFLINE_DISTRO_EXEMPT'
    | 'ARENA_BASED_MODE_EXEMPT'
    | 'COURSE_TRANSITION_EXEMPT'
    | 'INTRA_LEVEL_TRANSITION_EXEMPT'
    | 'STAGING_PORTAL_ENTRY_EXEMPT'
    | 'MAIN_GAME_BETWEEN_LEVELS'
    | 'PRE_GAMEPLAY_RIDE_NOW'
    | 'PRE_GAMEPLAY_RESTART';
}

const COURSE_SEGMENTS = new Set<string>([
  'AdventurePath',
  'HedgePath',
  'RastafariCave',
  'Overpass',
  'Suburb',
  'OpenTrench',
  'PoodleRideStoryBookDecisionZone',
  'PoodleRideStoryBookCourse',
  'PoodleRideStoryBookInitialPath',
  'PoodleRideStoryBookCourse1_Seg1',
  'PoodleRideStoryBookCourse1_Break1',
  'PoodleRideStoryBookCourse1_Seg2',
  'PoodleRideStoryBookCourse1_Break2',
  'PoodleRideStoryBookCourse1_Seg3',
  'PoodleRideStoryBookCourse1_Break3',
  'PoodleRideStoryBookCourse1_Seg4',
  'PoodleRideStoryBookGoalZone',
  'PixelGardenGallopDecisionZone',
  'PixelGardenGallop_Course_1',
  'PixelGardenGallop_Course_2',
  'PixelGardenGallop_Course_3',
  'PixelGardenGallop_Course_4',
  'PixelGardenGallop_Course_5',
  'PixelGardenGallop_Course_6',
  'PixelGardenGallop_Course_7',
  'PixelGardenGallop_Course_8',
]);

const MAIN_GAME_LEVEL_MAP: ReadonlyArray<{ areas: ReadonlySet<string>; levelIndex: number; theme: InterstitialLevelTheme }> = [
  {
    areas: new Set(['Foyer', 'Garden', 'FrontPorch', 'BackPorch', 'Sidewalk', 'Street', 'PortalTunnel']),
    levelIndex: 0,
    theme: 'Level0',
  },
  {
    areas: new Set(['WandaPlatform', 'WandasWarpHouse', 'PinkHouseFoyer', 'PinkHouseTeaRoom', 'PinkHouseDiningRoom', 'PinkHouseKitchen']),
    levelIndex: 1,
    theme: 'Level1',
  },
  {
    areas: new Set(['Soca_Path', 'AllisonsPorch', 'AllisonsFoyer', 'Allisons2ndFloor', 'Allisons3rdFloor', 'AllisonsRooftop']),
    levelIndex: 2,
    theme: 'Level2',
  },
];

export class InterstitialAdPolicyEngine {
  public static isArenaBasedArea(areaId?: string): boolean {
    if (!areaId) return false;
    return Boolean(getWorld1BlueprintByArea(areaId)) || areaId === 'SelectorHouse' || areaId === 'Selector_House';
  }

  public static isCourseArea(areaId?: string): boolean {
    return Boolean(areaId && COURSE_SEGMENTS.has(areaId));
  }

  public static resolveThemeForArea(targetArea?: string, pendingType?: string): InterstitialLevelTheme {
    if (pendingType === 'START_GAME') return 'Level0';
    if (!targetArea) return 'Default';

    if (targetArea === 'Soca_Path') return 'Level0';
    if (
      targetArea.startsWith('PinkHouse') ||
      targetArea === 'WandaPlatform' ||
      targetArea === 'WandasWarpHouse'
    ) {
      return 'Level1';
    }

    const found = MAIN_GAME_LEVEL_MAP.find((entry) => entry.areas.has(targetArea));
    return found ? found.theme : 'Default';
  }

  /**
   * Offline distros never display interstitial ads before gameplay.
   */
  public static evaluatePreGameplay(trigger: PreGameplayAdTrigger): InterstitialAdDecision {
    if (isInterstitialAdExemptDistro()) {
      return {
        shouldShowAd: false,
        levelTheme: 'Default',
        targetAdLevel: 0,
        reason: 'OFFLINE_DISTRO_EXEMPT',
      };
    }

    return {
      shouldShowAd: true,
      levelTheme: 'Level0',
      targetAdLevel: 0,
      reason: trigger === 'RIDE_NOW' ? 'PRE_GAMEPLAY_RIDE_NOW' : 'PRE_GAMEPLAY_RESTART',
    };
  }

  /**
   * Evaluates whether transitioning between areas should show a between-level ad.
   * Offline games, arena-based worlds, and course segments are always exempt.
   */
  public static evaluateAreaTransition(ctx: InterstitialTransitionContext): InterstitialAdDecision {
    if (isInterstitialAdExemptDistro()) {
      return {
        shouldShowAd: false,
        levelTheme: 'Default',
        targetAdLevel: 0,
        reason: 'OFFLINE_DISTRO_EXEMPT',
      };
    }

    const {
      fromArea,
      toArea,
      isLevelComplete,
      isCourseTransition,
      fromLevelNumber,
      toLevelNumber,
    } = ctx;

    if (this.isArenaBasedArea(fromArea) || this.isArenaBasedArea(toArea)) {
      return {
        shouldShowAd: false,
        levelTheme: 'Default',
        targetAdLevel: 0,
        reason: 'ARENA_BASED_MODE_EXEMPT',
      };
    }

    if (isCourseTransition || this.isCourseArea(fromArea) || this.isCourseArea(toArea)) {
      return {
        shouldShowAd: false,
        levelTheme: this.resolveThemeForArea(toArea),
        targetAdLevel: 0,
        reason: 'COURSE_TRANSITION_EXEMPT',
      };
    }

    if (fromArea === toArea) {
      return {
        shouldShowAd: false,
        levelTheme: this.resolveThemeForArea(toArea),
        targetAdLevel: 0,
        reason: 'INTRA_LEVEL_TRANSITION_EXEMPT',
      };
    }

    if (toArea === 'PortalTunnel') {
      return {
        shouldShowAd: false,
        levelTheme: 'Level0',
        targetAdLevel: 0,
        reason: 'STAGING_PORTAL_ENTRY_EXEMPT',
      };
    }

    const fromRule = MAIN_GAME_LEVEL_MAP.find((entry) => entry.areas.has(fromArea));
    const toRule = MAIN_GAME_LEVEL_MAP.find((entry) => entry.areas.has(toArea));
    if (fromRule && toRule && fromRule.levelIndex !== toRule.levelIndex) {
      return {
        shouldShowAd: true,
        levelTheme: toRule.theme,
        targetAdLevel: toRule.levelIndex,
        reason: 'MAIN_GAME_BETWEEN_LEVELS',
      };
    }

    const hasNumericStep =
      typeof fromLevelNumber === 'number' &&
      typeof toLevelNumber === 'number' &&
      fromLevelNumber !== toLevelNumber;

    if (isLevelComplete || hasNumericStep) {
      const resolvedLevel = toRule?.levelIndex ?? toLevelNumber ?? 1;
      return {
        shouldShowAd: true,
        levelTheme: this.resolveThemeForArea(toArea),
        targetAdLevel: resolvedLevel,
        reason: 'MAIN_GAME_BETWEEN_LEVELS',
      };
    }

    return {
      shouldShowAd: false,
      levelTheme: this.resolveThemeForArea(toArea),
      targetAdLevel: toRule?.levelIndex ?? 0,
      reason: 'INTRA_LEVEL_TRANSITION_EXEMPT',
    };
  }
}
