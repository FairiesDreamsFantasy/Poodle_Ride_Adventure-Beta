import { Direction } from '../../../../../System/Logic/Engine/GameLogic';
import { AREA_DIMENSIONS } from '../../../../../System/Logic/Core/Constants';
import { TransitionResult } from '../../../../../System/Logic/Engine/Transitions';
import { handlePlaygroundEastArchways } from './Archways/EastArchways';
import { handlePlaygroundRamps } from './Ramps/PlaygroundRamps';

export const handleGrandPlaygroundTransitions = (
  area: string,
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  direction: Direction,
  doorwayStep: number,
  currentDims: { width: number, height: number }
): TransitionResult | null => {
  // 1. Delegate to archway handlers
  const eastRes = handlePlaygroundEastArchways(direction, level, currentDims, nextX, nextY, doorwayStep);
  if (eastRes) return eastRes;

  // 2. Delegate to ramp handlers
  const rampRes = handlePlaygroundRamps(area, direction, level, nextX, nextY, doorwayStep);
  if (rampRes) return rampRes;

  // 3. Other transitions (South to Arcade)
  if (direction === 'South' && nextY <= 1 && ((nextX >= 1 && nextX <= 10) || (nextX >= 1990 && nextX <= 2000))) {
    return {
      nextArea: 'WestGrandArcade' as any,
      nextX: nextX,
      nextY: AREA_DIMENSIONS.WestGrandArcade.height - 10,
      nextLevel: 'Floor',
      nextDoorwayStep: 0,
      msg: "You enter the West Grand Arcade.",
      isBlocked: false,
      shouldBark: false,
      barkMsg: "", barkCount: 1, isRampStep: false, isDescending: false
    };
  }

  return null;
};
