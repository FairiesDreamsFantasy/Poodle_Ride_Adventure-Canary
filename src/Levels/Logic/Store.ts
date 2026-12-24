import { create } from 'zustand';
import { LevelState } from './Types';

export const useLevelLogic = create<LevelState>((set) => ({
  currentWorld: 0,
  currentLevel: 0,
  gameMode: 'official-start',
  aiLevelsCompleted: 0,
  advanceLevel: () => set((state) => ({ currentLevel: state.currentLevel + 1 })),
  setLevel: (level) => set({ currentLevel: level }),
  setWorldAndLevel: (world, level, gameMode = 'arena-based') =>
    set({ currentWorld: world, currentLevel: level, gameMode }),
  recordAIGeneratedLevelAdvance: (targetLevel) => {
    let nextCompleted = 0;
    set((state) => {
      nextCompleted = state.aiLevelsCompleted + 1;
      return {
        currentWorld: 1,
        currentLevel: targetLevel,
        gameMode: 'ai-generated',
        aiLevelsCompleted: nextCompleted,
      };
    });
    return nextCompleted;
  },
  resetAIGeneratedProgress: () => set({ aiLevelsCompleted: 0 }),
}));
