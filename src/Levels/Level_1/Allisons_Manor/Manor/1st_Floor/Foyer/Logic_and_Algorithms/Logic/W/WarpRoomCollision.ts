
import { CollisionResult } from '../../../../../../../../../System/Logic/Engine/C/Collision';
import { GameState } from '../../../../../../../../../System/Logic/Core/Types';
import { AREA_DIMENSIONS } from '../../../../../../../../../System/Logic/Core/Constants';

/**
 * Allison's Manor Warp Room Collision Logic
 * Handles collisions for specific warp rooms within Allison's Manor.
 * Self-contained for ease of maintenance.
 */
export const handleWarpRoomCollision = (
  area: string,
  nextX: number,
  nextY: number,
  state: GameState
): Partial<CollisionResult> | null => {
  const currentDims = AREA_DIMENSIONS[area] || { width: 1000, height: 700 };
  let isBlocked = false;
  let wallDesc = "";

  if (area === 'AllisonsMountainsWarpRoom') {
    if (nextX <= 1 || nextX >= currentDims.width - 1 || nextY <= 1 || nextY >= currentDims.height - 1) {
      const isAtDoor = nextX >= currentDims.width - 1 && nextY >= 230 && nextY <= 250;
      if (!isAtDoor) {
        isBlocked = true;
        wallDesc = "The wall of the Mountains Specific Warp Room.";
      }
    }
    return { isBlocked, wallDesc };
  }

  if (area === 'WesternWarpRoom') {
     if (nextX <= 1 || nextX >= currentDims.width - 1 || nextY <= 1 || nextY >= currentDims.height - 1) {
      const isAtDoor = nextX >= currentDims.width - 1 && nextY >= 95 && nextY <= 115;
      if (!isAtDoor) {
        isBlocked = true;
        wallDesc = "The wall of the Western Warp Room.";
      }
    }
    return { isBlocked, wallDesc };
  }

  // Add other warp rooms here (Southeast Coast, Garden Specific, etc.)
  
  return null; // Not a managed warp room area
};
