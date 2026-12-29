export { 
  AREA_DIMENSIONS, 
  GRID_SIZE, 
  RAMP_X_MAX, 
  RAMP_Y_MAX, 
  RAMP_Y_MIN, 
  SW_RECT_X_MAX, 
  SW_RECT_Y_MAX,
  INITIAL_STATE,
  DIRECTIONS,
  MOVE_COOLDOWN,
  GAME_WIDTH,
  GAME_HEIGHT,
  TRUE_BLACK
} from '../../../Engine/Core/Constants';

export { getCSTTime, getLightingMode, isOutdoorArea } from '../../../Engine/Core/Utils';
export type { GameState } from '../../../Engine/Core/Types';
export type { Direction, SynthMode, BitMode } from '../../../../types';

export * from '../../../../Description_List';

import { getWallDescription as getWallDesc } from '../../../Engine/Core/Utils';

export const getWallDescription = (direction: any, area: string, x: number, y: number, level: string) => {
  return getWallDesc(direction, area, x, y, level);
};
