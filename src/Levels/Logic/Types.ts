import { SelectorHouseRouteTarget } from '@/src/World/General';

export type ActiveGameMode = SelectorHouseRouteTarget['gameMode'];

export interface LevelState {
  currentWorld: number;
  currentLevel: number;
  gameMode: ActiveGameMode;
  aiLevelsCompleted: number;
  advanceLevel: () => void;
  setLevel: (level: number) => void;
  setWorldAndLevel: (
    world: number,
    level: number,
    gameMode?: ActiveGameMode
  ) => void;
  recordAIGeneratedLevelAdvance: (targetLevel: number) => number;
  resetAIGeneratedProgress: () => void;
}
