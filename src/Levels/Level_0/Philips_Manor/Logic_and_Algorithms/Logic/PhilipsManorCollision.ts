import { Direction, GameState, AREA_DIMENSIONS } from '../../../../../System/Logic/GameLogic';

export interface CollisionResult {
  isBlocked: boolean;
  nextArea: string;
  nextX: number;
  nextY: number;
  nextLevel: 'Floor' | 'Sky' | 'Cellar';
  nextDoorwayStep: number;
  wallDesc?: string;
  msg?: string;
  shouldBark?: boolean;
  barkMsg?: string;
  barkCount?: number;
}

export function checkPhilipsManorCollision(
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  area: string,
  direction: Direction,
  doorwayStep: number,
  state: GameState
): CollisionResult | null {
  const currentDims = AREA_DIMENSIONS[area] || { width: 8000, height: 8000 };
  const midX = currentDims.width / 2;

  // --- FRONT PORCH ---
  if (area === 'PhilipsManorFrontPorch') {
    // North Wall: Yellow with doorway (3990 to 4010 west)
    if (nextY >= currentDims.height) {
      if (nextX >= 3990 && nextX <= 4010) {
        return null; // Transition
      }
      return {
        isBlocked: true,
        nextArea: area,
        nextX: gridX,
        nextY: gridY,
        nextLevel: level,
        nextDoorwayStep: doorwayStep,
        wallDesc: "You bump into the yellow wall of Philip's Manor."
      };
    }
    // South side is OPEN
    return null;
  }

  // --- FOYER ---
  if (area === 'PhilipsManorFoyer') {
    // Bounds check
    if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
      // South door (990 to 1010)
      if (nextY < 0 && nextX >= 990 && nextX <= 1010) {
        return null; // Transition south
      }
      // West Archway (0 to 20 feet from South wall)
      if (nextX < 0 && nextY >= 0 && nextY <= 20) {
        return null; // Transition west
      }
      return {
        isBlocked: true,
        nextArea: area,
        nextX: gridX,
        nextY: gridY,
        nextLevel: level,
        nextDoorwayStep: doorwayStep,
        wallDesc: "You bump into the wall of Philip's foyer."
      };
    }
  }

  // --- INDOOR PLAYGROUND ---
  if (area === 'PhilipsManorIndoorPlayground') {
    if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
       // East Archway (0-20 feet)
       if (nextX > currentDims.width && nextY >= 0 && nextY <= 20) {
           return null; // Transition
       }
       return {
         isBlocked: true,
         nextArea: area,
         nextX: gridX,
         nextY: gridY,
         nextLevel: level,
         nextDoorwayStep: doorwayStep,
         wallDesc: "You bump into the ceramic jungle walls of the playground."
       };
    }
  }

  return null;
}
