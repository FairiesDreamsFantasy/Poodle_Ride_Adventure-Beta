import { Direction, GameState } from '../../../../System/Logic/Core/Types';
import { TransitionResult } from '../../../../System/Logic/Engine/T/Transitions';
import { AREA_DIMENSIONS } from '../../../../System/Logic/Core/Constants';
import { isNorthward, isSouthward, isWestward, isEastward } from '../../../../System/Logic/Core/Utils/Direction';

export const handlePhilipsManorTransitions = (
  area: string,
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  direction: Direction,
  doorwayStep: number,
  currentDims: { width: number, height: number },
  state: GameState
): TransitionResult | null => {
  let nextArea = area;
  let nextX_out = nextX;
  let nextY_out = nextY;
  let nextLevel = level;
  let nextDoorwayStep = doorwayStep;
  let msg = "";
  let isBlocked = false;
  let shouldBark = false;
  let barkMsg = "";
  let isRampStep = false;
  let isDescending = false;

  const midX = currentDims.width / 2;
  const relX = Math.max(0, Math.min(1, nextX / currentDims.width));

  // --- PHILIPS MANOR LAND ---
  if (area === 'PhilipsManorLand') {
    if (isNorthward(direction) && nextY >= currentDims.height) {
       msg = "You reach the brick sidewalk of Philip's Manor.";
       nextArea = 'PhilipsManorSidewalk';
       nextY_out = 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorSidewalk.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
    if (isSouthward(direction) && nextY <= 1) {
       msg = "You return to the street north of Rasta-Manor.";
       nextArea = 'Street';
       nextY_out = AREA_DIMENSIONS.Street.height - 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.Street.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // --- PHILIPS MANOR SIDEWALK ---
  if (area === 'PhilipsManorSidewalk') {
    if (isNorthward(direction) && nextY >= currentDims.height) {
       // Door check for Porch
       if (Math.abs(nextX - midX) < 1000) { // Large porch entry
          msg = "You step onto Philip's Manor Front Porch.";
          nextArea = 'PhilipsManorFrontPorch';
          nextY_out = 10;
          const porchRelX = (nextX - (midX - 1000)) / 2000;
          nextX_out = Math.floor(porchRelX * AREA_DIMENSIONS.PhilipsManorFrontPorch.width);
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       } else {
          // Path to the street? Let's say outer edges lead to street
          msg = "You proceed to the street in front of the Manor.";
          nextArea = 'PhilipsManorStreet';
          nextY_out = 10;
          nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorStreet.width);
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       }
    }
    if (isSouthward(direction) && nextY <= 1) {
       msg = "You return to the manor's expansive grounds.";
       nextArea = 'PhilipsManorLand';
       nextY_out = AREA_DIMENSIONS.PhilipsManorLand.height - 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorLand.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // --- PHILIPS MANOR FRONT PORCH ---
  if (area === 'PhilipsManorFrontPorch') {
    if (isNorthward(direction) && nextY >= currentDims.height) {
       // North Wall: Yellow with doorway (3990 to 4010 west)
       if (nextX >= 3990 && nextX <= 4010) { 
          msg = "You enter Philip's Manor Foyer.";
          nextArea = 'PhilipsManorFoyer';
          nextY_out = 10;
          nextX_out = 1000; // Center of foyer door
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       } else {
          isBlocked = true;
          msg = "You bump into the yellow wall.";
          return { nextArea, nextX: gridX, nextY: gridY, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       }
    }
    if (isSouthward(direction) && nextY <= 1) {
       msg = "You step back onto the brick sidewalk.";
       nextArea = 'PhilipsManorSidewalk';
       nextY_out = AREA_DIMENSIONS.PhilipsManorSidewalk.height - 10;
       nextX_out = midX; 
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // --- PHILIPS MANOR FOYER ---
  if (area === 'PhilipsManorFoyer') {
    if (isSouthward(direction) && nextY <= 1) {
       // South Wall door (990 to 1010 west)
       if (nextX >= 990 && nextX <= 1010) {
          msg = "You exit the Foyer onto the Porch.";
          nextArea = 'PhilipsManorFrontPorch';
          nextY_out = AREA_DIMENSIONS.PhilipsManorFrontPorch.height - 10;
          nextX_out = 4000; // Porch door center
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       } else {
          isBlocked = true;
          msg = "You bump into the foyer wall.";
          return { nextArea, nextX: gridX, nextY: gridY, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       }
    }
    // West Archway (0 to 20 feet from South wall)
    if (isWestward(direction) && nextX <= 1) {
       if (nextY >= 0 && nextY <= 20) {
          msg = "You pass through the jungle archway into the Indoor Playground.";
          nextArea = 'PhilipsManorIndoorPlayground';
          nextX_out = AREA_DIMENSIONS.PhilipsManorIndoorPlayground.width - 20;
          nextY_out = nextY; // Keep same Y
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       }
    }
  }

  // --- PHILIPS MANOR INDOOR PLAYGROUND ---
  if (area === 'PhilipsManorIndoorPlayground') {
    // East Archway (0 to 20 feet from South wall)
    if (isEastward(direction) && nextX >= currentDims.width - 1) {
       if (nextY >= 0 && nextY <= 20) {
          msg = "You return to the Foyer.";
          nextArea = 'PhilipsManorFoyer';
          nextX_out = 20;
          nextY_out = nextY;
          isBlocked = false;
          return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
       }
    }
  }

  // --- PHILIPS MANOR STREET ---
  if (area === 'PhilipsManorStreet') {
    if (isNorthward(direction) && nextY >= currentDims.height) {
       msg = "You reach the sidewalk on the other side of the street.";
       nextArea = 'PhilipsManorNorthSidewalk';
       nextY_out = 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorNorthSidewalk.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
    if (isSouthward(direction) && nextY <= 1) {
       msg = "You return to the manor's sidewalk.";
       nextArea = 'PhilipsManorSidewalk';
       nextY_out = AREA_DIMENSIONS.PhilipsManorSidewalk.height - 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorSidewalk.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // --- PHILIPS MANOR NORTH SIDEWALK ---
  if (area === 'PhilipsManorNorthSidewalk') {
    if (isNorthward(direction) && nextY >= currentDims.height) {
       // This leads to Adventure House
       msg = "You enter the Adventure House foyer.";
       nextArea = 'AdventureHouseFoyer';
       nextY_out = 10;
       const foyerRelX = Math.max(0, Math.min(1, nextX / currentDims.width));
       nextX_out = Math.floor(foyerRelX * AREA_DIMENSIONS.AdventureHouseFoyer.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
    if (isSouthward(direction) && nextY <= 1) {
       msg = "You step back onto the street.";
       nextArea = 'PhilipsManorStreet';
       nextY_out = AREA_DIMENSIONS.PhilipsManorStreet.height - 10;
       nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorStreet.width);
       isBlocked = false;
       return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  return null;
};
