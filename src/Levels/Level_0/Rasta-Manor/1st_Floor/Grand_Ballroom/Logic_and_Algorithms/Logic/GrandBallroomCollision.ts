import { AREA_DIMENSIONS } from '../../../../../../../System/Logic/Core/Constants';

export interface CollisionResult {
  isBlocked: boolean;
  wallDesc: string;
}

/**
 * Handles collision logic specifically for the Grand Ballroom.
 * Features solid marble walls and high archways to the Foyer at the Sky level.
 */
export const handleGrandBallroomCollision = (
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar' | 'Mezzanine'
): CollisionResult => {
  const currentDims = AREA_DIMENSIONS['GrandBallroom'] || { width: 2000, height: 2000 };
  let isBlocked = false;
  let wallDesc = "";

  const isSky = level === 'Sky';

  // Basic boundary checks
  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    // Archways to Foyer at Sky level (West wall)
    const isAtWestSkyArchNorth = isSky && nextX <= 0 && nextY >= 1984 && nextY <= 1994;
    const isAtWestSkyArchSouth = isSky && nextX <= 0 && nextY >= 0 && nextY <= 10;
    
    // South door to East Grand Arcade (Southeast corner)
    const isAtSouthDoor = level === 'Floor' && nextY <= 0 && nextX >= 1980 && nextX <= 2000;
    
    if (isAtWestSkyArchNorth || isAtWestSkyArchSouth || isAtSouthDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= currentDims.height) wallDesc = "The North wall of the Grand Ballroom is solid marble.";
      else if (nextY <= 0) wallDesc = "The South wall of the Grand Ballroom is solid marble, except for the Southeast archway.";
      else if (nextX >= currentDims.width) wallDesc = "The East wall of the Grand Ballroom is solid marble.";
      else if (nextX <= 0) wallDesc = "The West wall of the Grand Ballroom is solid marble, except for the high archways to the Foyer.";
    }
  }

  return { isBlocked, wallDesc };
};
