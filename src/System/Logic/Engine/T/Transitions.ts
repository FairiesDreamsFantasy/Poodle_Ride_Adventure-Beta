import { Direction } from '../../../../types';
import { GameState } from '../../Core/Types';
import { AREA_DIMENSIONS, SW_RECT_Y_MAX, CELLAR_LANDING_X_MIN, CELLAR_LANDING_X_MAX, CELLAR_LANDING_Y_MIN, CELLAR_LANDING_Y_MAX } from '../../Core/Constants';
import { handleRastaManorTransitions } from '../../../../Level_0/Rasta-Manor/Transitions/RastaManorTransitions';
import { handlePhilipsManorTransitions } from '../../../../Levels/Level_0/Philips_Manor/Transitions/PhilipsManorTransitions';
import { isNorthward, isSouthward, isEastward, isWestward } from '../../Core/Utils/Direction';

export interface TransitionResult {
  nextArea: string;
  nextX: number;
  nextY: number;
  nextLevel: 'Floor' | 'Sky' | 'Cellar';
  nextDoorwayStep: number;
  msg: string;
  isBlocked: boolean;
  shouldBark: boolean;
  barkMsg: string;
  barkCount?: number;
  barkArea?: string;
  isRampStep: boolean;
  isDescending: boolean;
  nextDirection?: Direction;
  isLevelComplete?: boolean;
}

export const handleTransitions = (
  area: string,
  gridX: number,
  gridY: number,
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Cellar',
  direction: Direction,
  doorwayStep: number,
  currentDims: { width: number, height: number },
  doorMin: number,
  doorMax: number,
  doorCenterX: number,
  state: GameState
): TransitionResult => {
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
  let nextDirection: Direction | undefined = undefined;

  // Delegate Rasta-Manor transitions to the self-contained module
  const rastaManorResult = handleRastaManorTransitions(
    area, gridX, gridY, nextX, nextY, level, direction, doorwayStep,
    currentDims, doorMin, doorMax, doorCenterX, state
  );

  if (rastaManorResult) {
    return rastaManorResult;
  }

  // Delegate Philip's Manor transitions
  const philipsManorResult = handlePhilipsManorTransitions(
    area, gridX, gridY, nextX, nextY, level, direction, doorwayStep, currentDims, state
  );

  if (philipsManorResult) {
    return philipsManorResult;
  }

  // --- TARDIS TRANSITIONS (Mini World) ---
  if (area === 'MiniSidewalk' && isNorthward(direction) && nextY >= currentDims.height) {
     const relX = nextX / currentDims.width;
     if (relX >= 0.4 && relX <= 0.6) { // Center-ish
        nextArea = 'MiniFrontPorch';
        nextY_out = 10;
        nextX_out = (relX - 0.4) / 0.2 * 175;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
     }
  }

  if (area === 'MiniFrontPorch' && isNorthward(direction) && nextY >= currentDims.height) {
     // User: "When entering the porch with 95 feet to 105 feet marker using a 175 feet marker at the north"
     if (nextX >= 95 && nextX <= 105) {
        msg = "TARDIS EFFECT: The miniature porch expands instantly! You are now on the grand Front Porch.";
        nextArea = 'FrontPorch';
        nextY_out = 50; 
        nextX_out = 4000; // Center of full porch
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
     }
  }

  // Jumping back out to Mini Sidewalk
  if (area === 'FrontPorch' && isNorthward(direction) && nextY >= currentDims.height) {
      msg = "TARDIS EFFECT: The manor shrinks into the distance. You are on the sidewalk.";
      nextArea = 'Sidewalk'; // Or MiniSidewalk if preferred
      nextY_out = 10;
      nextX_out = 4000;
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- REGULAR TRANSITIONS ---
  if (area === 'Sidewalk' && isSouthward(direction) && nextY <= 1) {
    if (nextDoorwayStep === 8) {
      msg = "You are back on the porch.";
      nextArea = 'FrontPorch';
      nextY_out = AREA_DIMENSIONS.FrontPorch.height - 10;
      // Preserve relative X position
      const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
      nextX_out = Math.floor(relX * AREA_DIMENSIONS.FrontPorch.width);
      nextDoorwayStep = 0;
      isBlocked = false;
    } else {
      shouldBark = true;
      barkMsg = "The Poodle Barks Elegantly";
      nextDoorwayStep = nextDoorwayStep + 1;
      nextY_out = 1;
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // Street Transition
  if (area === 'Sidewalk' && isNorthward(direction) && nextY >= currentDims.height) {
    msg = "You are now on the street. Ahead of you is the expansive Philip's Manor grounds.";
    nextArea = 'Street';
    nextY_out = 10;
    // Preserve relative X position (Clamped to prevent negative or out-of-bounds numbers)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.Street.width);
    isBlocked = false;
  } else if (area === 'Street' && direction === 'South' && nextY <= 1) {
    msg = "You are back on the sidewalk.";
    nextArea = 'Sidewalk';
    nextY_out = AREA_DIMENSIONS.Sidewalk.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.Sidewalk.width);
    isBlocked = false;
  }

  // Widen door threshold for Street to Adventure House
  const isAtStreetNorthDoor = nextX >= doorMin - 100 && nextX <= doorMax + 100 && nextY >= currentDims.height;

  // Street to Adventure House (REDIRECTED)
  if (area === 'Street' && isNorthward(direction) && nextY >= currentDims.height) {
    msg = "You enter the vast lands of Philip's Manor.";
    nextArea = 'PhilipsManorLand';
    nextY_out = 10;
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorLand.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseFoyer' && direction === 'South' && nextY <= 1) {
    msg = "You step back onto the sidewalk.";
    nextArea = 'PhilipsManorNorthSidewalk';
    nextY_out = AREA_DIMENSIONS.PhilipsManorNorthSidewalk.height - 10;
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.PhilipsManorNorthSidewalk.width);
    isBlocked = false;
  }

  // Adventure House Internal Transitions
  let isLevelComplete = false;

  if (area === 'AdventureHouseFoyer' && isNorthward(direction) && nextY >= currentDims.height) {
    msg = "You enter the long hallway.";
    nextArea = 'AdventureHouseHallway';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseHallway.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseHallway' && direction === 'South' && nextY <= 1) {
    msg = "You are back in the foyer.";
    nextArea = 'AdventureHouseFoyer';
    nextY_out = AREA_DIMENSIONS.AdventureHouseFoyer.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseFoyer.width);
    isBlocked = false;
  }

  if (area === 'AdventureHouseHallway' && isNorthward(direction) && nextY >= currentDims.height) {
    msg = "You enter the tea room.";
    nextArea = 'AdventureHouseTeaRoom';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseTeaRoom.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseTeaRoom' && direction === 'South' && nextY <= 1) {
    msg = "You are back in the hallway.";
    nextArea = 'AdventureHouseHallway';
    nextY_out = AREA_DIMENSIONS.AdventureHouseHallway.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseHallway.width);
    isBlocked = false;
  }

  if (area === 'AdventureHouseTeaRoom' && isNorthward(direction) && nextY >= currentDims.height) {
    msg = "You enter the narrow hallway.";
    nextArea = 'AdventureHouseNarrowHallway';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseNarrowHallway.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseNarrowHallway' && direction === 'South' && nextY <= 1) {
    msg = "You are back in the tea room.";
    nextArea = 'AdventureHouseTeaRoom';
    nextY_out = AREA_DIMENSIONS.AdventureHouseTeaRoom.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseTeaRoom.width);
    isBlocked = false;
  }

  if (area === 'AdventureHouseNarrowHallway' && direction === 'East' && nextX >= currentDims.width) {
    msg = "You make a right turn and enter the music room.";
    nextArea = 'AdventureHouseMusicRoom';
    nextX_out = 10;
    // Preserve relative Y position (Clamped)
    const relY = Math.max(0, Math.min(1, nextY / currentDims.height));
    nextY_out = Math.floor(relY * AREA_DIMENSIONS.AdventureHouseMusicRoom.height);
    isBlocked = false;
  } else if (area === 'AdventureHouseMusicRoom' && direction === 'West' && nextX <= 1) {
    msg = "You are back in the narrow hallway.";
    nextArea = 'AdventureHouseNarrowHallway';
    nextX_out = AREA_DIMENSIONS.AdventureHouseNarrowHallway.width - 10;
    // Preserve relative Y position (Clamped)
    const relY = Math.max(0, Math.min(1, nextY / currentDims.height));
    nextY_out = Math.floor(relY * AREA_DIMENSIONS.AdventureHouseNarrowHallway.height);
    isBlocked = false;
  }

  if (area === 'AdventureHouseMusicRoom' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You make a left turn to enter the door, and ride Abigay through a bridge hallway.";
    nextArea = 'AdventureHouseBridgeHallway';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseBridgeHallway.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseBridgeHallway' && direction === 'South' && nextY <= 1) {
    msg = "You are back in the music room.";
    nextArea = 'AdventureHouseMusicRoom';
    nextY_out = AREA_DIMENSIONS.AdventureHouseMusicRoom.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseMusicRoom.width);
    isBlocked = false;
  }

  if (area === 'AdventureHouseBridgeHallway' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You enter the trench hallway.";
    nextArea = 'AdventureHouseTrenchHallway';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseTrenchHallway.width);
    isBlocked = false;
  } else if (area === 'AdventureHouseTrenchHallway' && direction === 'South' && nextY <= 1) {
    msg = "You are back in the bridge hallway.";
    nextArea = 'AdventureHouseBridgeHallway';
    nextY_out = AREA_DIMENSIONS.AdventureHouseBridgeHallway.height - 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventureHouseBridgeHallway.width);
    isBlocked = false;
  }

  if (area === 'AdventureHouseTrenchHallway' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You go through the backdoor. The adventure begins!";
    nextArea = 'AdventurePath';
    nextY_out = 10;
    // Preserve relative X position (Clamped to prevent negative numbers)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.AdventurePath.width);
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // Adventure Path Sequence
  if (area === 'AdventurePath' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You enter the Hedge Path. Hedges line both sides. Watch out for bushes!";
    nextArea = 'HedgePath';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.HedgePath.width);
    isBlocked = false;
    isRampStep = true;
  } else if (area === 'HedgePath' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You enter the Rastafari Cave. A gentle glow illuminates the path. White ceramic tiles underfoot.";
    nextArea = 'RastafariCave';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.RastafariCave.width);
    isBlocked = false;
    isRampStep = true;
  } else if (area === 'RastafariCave' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You emerge from the cave onto an Overpass. You can see a farmer and his wife below.";
    nextArea = 'Overpass';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.Overpass.width);
    isBlocked = false;
    isRampStep = true;
  } else if (area === 'Overpass' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You enter a quiet Suburb. Tracked path leads the way.";
    nextArea = 'Suburb';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.Suburb.width);
    isBlocked = false;
    isRampStep = true;
  } else if (area === 'Suburb' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You reach an Open Trench. Ceramic bricks and tall barriers surround you.";
    nextArea = 'OpenTrench';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.OpenTrench.width);
    isBlocked = false;
    isRampStep = true;
  } else if (area === 'OpenTrench' && direction === 'North' && nextY >= currentDims.height) {
    msg = "FINISH LINE! Level Complete. You are ready for the next level.";
    nextArea = 'Soca_Path';
    nextY_out = 10;
    // Preserve relative X position (Clamped)
    const relX = Math.max(0, Math.min(1, nextX / currentDims.width));
    nextX_out = Math.floor(relX * AREA_DIMENSIONS.Soca_Path.width);
    isBlocked = false;
    isLevelComplete = true;
  }

  // Allison's Manor Transitions (Soca Path to Porch via 10-cycle ramp)
  const isAtAllisonsRamp = nextY >= currentDims.height;
  if (area === 'Soca_Path' && direction === 'North' && isAtAllisonsRamp) {
    if (nextDoorwayStep === 10) {
      msg = "You reach the top of the ramp and pass through the open gate onto the hexagonal brick path. As you reach the manor, the ornate gate—red with yellow flowers, green vines, and brown twigs, built with brass and steel—automatically closes behind you.";
      nextArea = 'AllisonsPorch';
      nextY_out = 10;
      // Preserve relative X position
      const relX = nextX / currentDims.width;
      nextX_out = Math.floor(relX * AREA_DIMENSIONS.AllisonsPorch.width);
      nextDoorwayStep = 0;
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    } else {
      // Soca Path transition: No arbitrary bark or 5-beep sequence
      shouldBark = false;
      barkMsg = "";
      const barkCount = 0;
      nextDoorwayStep = nextDoorwayStep + 1;
      nextY_out = currentDims.height;
      nextX_out = nextX; // Preserve X
      isBlocked = false;
      isRampStep = true;
      isDescending = false; // Ascending North
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, barkCount, isRampStep, isDescending };
    }
  } else if (area === 'AllisonsPorch' && direction === 'South' && nextY <= 1) {
    msg = "The ornate gate—red with yellow flowers, green vines, and brown twigs, built with brass and steel—is closed and locked. You cannot return to the Soca Path.";
    isBlocked = true;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // Porch to Foyer (9-bark transition) - Widened threshold
  const isAtPorchCenterRamp = nextX >= 490 && nextX <= 510 && nextY >= currentDims.height;
  if (area === 'AllisonsPorch' && direction === 'North' && isAtPorchCenterRamp) {
    if (nextDoorwayStep === 9) {
      msg = "You enter the grand foyer of Allison's Manor.";
      nextArea = 'AllisonsFoyer';
      nextY_out = 10;
      // Preserve relative X position
      const relX = nextX / currentDims.width;
      nextX_out = Math.floor(relX * AREA_DIMENSIONS.AllisonsFoyer.width);
      nextDoorwayStep = 0;
      isBlocked = false;
    } else {
      shouldBark = true;
      barkMsg = "The Poodle Barks Elegantly";
      const barkCount = 1;
      nextDoorwayStep = nextDoorwayStep + 1;
      nextY_out = currentDims.height;
      nextX_out = nextX; // Preserve X
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, barkCount, isRampStep, isDescending };
    }
  } else if (area === 'AllisonsFoyer' && direction === 'South' && nextY <= 1 && nextX >= 490 && nextX <= 510) {
    if (nextDoorwayStep === 1) {
      msg = "You step back onto the porch.";
      nextArea = 'AllisonsPorch';
      nextY_out = AREA_DIMENSIONS.AllisonsPorch.height - 10;
      // Preserve relative X position
      const relX = nextX / currentDims.width;
      nextX_out = Math.floor(relX * AREA_DIMENSIONS.AllisonsPorch.width);
      nextDoorwayStep = 0;
      isBlocked = false;
    } else if (nextDoorwayStep >= 2) {
      shouldBark = true;
      barkMsg = "The Poodle Barks Elegantly";
      const barkCount = 1;
      nextDoorwayStep = nextDoorwayStep - 1;
      nextY_out = 1;
      nextX_out = nextX; // Preserve X
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, barkCount, isRampStep, isDescending };
    } else {
      shouldBark = true;
      barkMsg = "The Poodle Barks Elegantly";
      const barkCount = 1;
      nextDoorwayStep = 9;
      nextY_out = 1;
      nextX_out = nextX; // Preserve X
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, barkCount, isRampStep, isDescending };
    }
  }

  // --- Allison's Manor Restaurant Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'North' && nextY >= 500 && nextX >= 240 && nextX <= 260) {
    msg = "You enter Allison's Communal Dining & Restaurant.";
    nextArea = 'AllisonsRestaurant';
    nextY_out = 10;
    nextX_out = 250;
    isBlocked = false;
  } else if (area === 'AllisonsRestaurant' && direction === 'South' && nextY <= 1) {
    msg = "You exit the dining facility back into the Allison's Manor Foyer.";
    nextArea = 'AllisonsFoyer';
    nextY_out = 490;
    nextX_out = 250;
    isBlocked = false;
  } else if (area === 'AllisonsRestaurant' && direction === 'North' && nextY >= 199) {
    if (nextX >= 230 && nextX <= 250) {
      msg = "You step out into the outdoor cooking area's rear porch.";
      nextArea = 'AllisonsRestaurantOutdoor';
      nextY_out = 10;
      nextX_out = 100;
      isBlocked = false;
    } else if (nextX >= 480 && nextX <= 500) {
      msg = "You exit the kitchen to the outdoor cooking area.";
      nextArea = 'AllisonsRestaurantOutdoor';
      nextY_out = 10;
      nextX_out = 400;
      isBlocked = false;
    }
  } else if (area === 'AllisonsRestaurantOutdoor' && direction === 'South' && nextY <= 1) {
    msg = "You return to the kitchen of the communal dining facility.";
    nextArea = 'AllisonsRestaurant';
    nextY_out = 190;
    nextX_out = nextX <= 250 ? 240 : 490;
    isBlocked = false;
  } else if (area === 'AllisonsFoyer' && direction === 'West' && nextX <= 1 && nextY >= 230 && nextY <= 250) {
    msg = "You enter the Mountains Specific Warp Room.";
    nextArea = 'AllisonsMountainsWarpRoom';
    nextY_out = 240;
    nextX_out = 190;
    isBlocked = false;
  } else if (area === 'AllisonsMountainsWarpRoom' && direction === 'East' && nextX >= 199) {
    if (nextY >= 230 && nextY <= 250) {
      msg = "You exit the warp room back into the Foyer.";
      nextArea = 'AllisonsFoyer';
      nextY_out = 240;
      nextX_out = 10;
      isBlocked = false;
    }
  } else if (area === 'AllisonsFoyer' && direction === 'North' && nextY >= 500 && nextX >= 115 && nextX <= 135) {
    msg = "You enter Allison's Store. The air is warm and filled with the smell of new clothes and fresh products.";
    nextArea = 'AllisonsStore';
    nextX_out = 200; // Center-ish of 235
    nextY_out = 10;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'AllisonsStore' && direction === 'South' && nextY <= 1) {
    msg = "You exit the store back into the Manor Foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 125;
    nextY_out = 490;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'AllisonsMountainsWarpRoom' && direction === 'North' && nextY >= 475 && nextX >= 4 && nextX <= 20) {
    msg = "You ride through the rock-framed picture of the Mountain Pass. A freezing wind blows past as you pass through the wall!";
    nextX_out = 100;
    nextY_out = 100;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- Allison's Manor Teleportation (NW Corner TARSIS Ramps) ---
  // Rampway Area for 500x500: x1-30, y320-500
  const isNWCorner = nextX >= 1 && nextX <= 30 && nextY >= 320 && nextY <= 500;

  if (isNWCorner) {
    // 1st Floor (Foyer) Teleportations
    if (area === 'AllisonsFoyer') {
      // Pad 1: x15-30, y325-340 -> Leads to 2nd Floor
      if (nextX >= 15 && nextX <= 30 && nextY >= 325 && nextY <= 340) {
        msg = "TARSIS EFFECT: The space twists as you are teleported to the second floor!";
        nextArea = 'Allisons2ndFloor';
        nextX_out = 20;
        nextY_out = 335;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
      // Pad 2: x15-30, y470-485 -> leads South back to the foyer
      if (nextX >= 15 && nextX <= 30 && nextY >= 470 && nextY <= 485 && direction === 'South') {
        msg = "TARSIS EFFECT: A warp zone sends you back to the center of the foyer.";
        nextX_out = 250;
        nextY_out = 100;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
    }

    // 2nd Floor Teleportations
    if (area === 'Allisons2ndFloor') {
      // Pad 2: x15-30, y470-485 -> Leads to 3rd Floor
      if (nextX >= 15 && nextX <= 30 && nextY >= 470 && nextY <= 485) {
        msg = "TARSIS EFFECT: You are teleported to the third floor!";
        nextArea = 'Allisons3rdFloor';
        nextX_out = 20;
        nextY_out = 475;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
      // Pad 1: x15-30, y325-340 -> Teleports back to 1st Floor
      if (nextX >= 15 && nextX <= 30 && nextY >= 325 && nextY <= 340) {
        msg = "TARSIS EFFECT: You are teleported back down to the first floor foyer.";
        nextArea = 'AllisonsFoyer';
        nextX_out = 20;
        nextY_out = 335;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
    }

    // 3rd Floor Teleportations
    if (area === 'Allisons3rdFloor') {
      // Pad 1: x15-30, y325-340 -> Leads to Rooftop
      if (nextX >= 15 && nextX <= 30 && nextY >= 325 && nextY <= 340) {
        msg = "TARSIS EFFECT: You emerge onto the rooftop garden via teleportation!";
        nextArea = 'AllisonsRooftop';
        nextX_out = 20;
        nextY_out = 335;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
      // Pad 2: x15-30, y470-485 -> Leads back to 2nd Floor
      if (nextX >= 15 && nextX <= 30 && nextY >= 470 && nextY <= 485) {
        msg = "TARSIS EFFECT: You return to the second floor via teleportation.";
        nextArea = 'Allisons2ndFloor';
        nextX_out = 20;
        nextY_out = 475;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
    }

    // Rooftop Teleportations
    if (area === 'AllisonsRooftop') {
      // Pad 2: x15-30, y470-485 -> Leads back to 3rd Floor
      if (nextX >= 15 && nextX <= 30 && nextY >= 470 && nextY <= 485) {
        msg = "TARSIS EFFECT: You return to the third floor landing.";
        nextArea = 'Allisons3rdFloor';
        nextX_out = 20;
        nextY_out = 475;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
      }
    }
  } else if (area === 'PablotsFarm') {
    const scale = currentDims.width / 2087;
    // Exit Red Barn to go back to transition effect (East end)
    if (nextX >= 2040 * scale && nextY >= 950 * scale && nextY <= 1050 * scale) {
      msg = "You enter the red barn and feel the familiar magic taking you back towards the manor.";
      nextArea = 'WesternTarsisEffect';
      nextX_out = 10; 
      nextY_out = 10;
      isBlocked = false;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
    // Enter Yellow Barn to start Course (Southwest corner)
    if (nextX >= 0 && nextX <= 250 * scale && nextY >= 1900 * scale && nextY <= 2087 * scale) {
      const hasWand = state.inventory.items.some(item => item.id === 'magic-wand');
      if (hasWand) {
        msg = "With the magic wand in hand, the yellow barn door swings open. 20,000 feet of adventure await!";
        nextArea = 'PablotsPonyField';
        nextX_out = 19995; 
        nextY_out = 10;
        isBlocked = false;
        return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending, nextDirection: 'West' };
      } else {
        msg = "The yellow barn door is sealed shut with a magical force. You feel like you need a magic wand to open it.";
        isBlocked = true;
      }
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }
  
  // --- Garden Specific Warp Room Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'North' && nextY >= 600 && nextX >= 765 && nextX <= 785) {
    msg = "You enter the Garden Specific Warp Room. The air is filled with the scent of white roses.";
    nextArea = 'GardenSpecificWarpRoom';
    nextX_out = 25; // Centered back in relative x15-x35 door
    nextY_out = 10;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'GardenSpecificWarpRoom' && direction === 'South' && nextY <= 1) {
    msg = "You exit the Garden Specific Warp Room and return to the foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 775; // Centered back in Foyer
    nextY_out = 590;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- Southeast Coast Warp Room Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'South' && nextY <= 100 && nextX >= 765 && nextX <= 785) {
    msg = "You enter the Southeast Coast Warp Room. The air smells of sea salt and palm trees.";
    nextArea = 'SoutheastCoastWarpRoom';
    nextX_out = 25; // Centered in relative x15-x35 door
    nextY_out = 95; 
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'SoutheastCoastWarpRoom' && direction === 'North' && nextY >= 100) {
    msg = "You exit the Southeast Coast Warp Room and return to the foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 775; // Centered back in Foyer door
    nextY_out = 110;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- Western Warp Room Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'South' && nextY <= 180 && nextX >= 2 && nextX <= 14) {
    msg = "You enter the Western Warp Room. The air smells of polished wood and farm life.";
    nextArea = 'WesternWarpRoom';
    nextX_out = 8; // Center of x2-x14 door
    nextY_out = 175; 
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } 

  // --- Futuristic Frenzy Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'East' && nextX >= 800 && nextY >= 465 && nextY <= 485) {
    msg = "The sliding riveted steel doors pull apart, revealing a neon-lit futuristic city. You have entered Futuristic Frenzy.";
    nextArea = 'FuturisticFrenzy';
    nextX_out = 5; // Near West wall door
    nextY_out = 115; // Center of y105-y125 interior door
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'FuturisticFrenzy' && direction === 'West' && nextX <= 1 && nextY >= 105 && nextY <= 125) {
    msg = "You exit Futuristic Frenzy and return to the manor foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 795; 
    nextY_out = 475;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- Babylon Is Finally Fallen Transitions ---
  if (area === 'AllisonsFoyer' && direction === 'East' && nextX >= 800 && nextY >= 215 && nextY <= 235) {
    msg = "The sliding doors, depicting a beautiful African sunset, open to reveal a room celebrating African heritage and future tech. You enter 'Babylon' Is Finally Fallen.";
    nextArea = 'BabylonIsFinallyFallen';
    nextX_out = 5; 
    nextY_out = 110; // Center of y105-y115 interior door
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'BabylonIsFinallyFallen' && direction === 'West' && nextX <= 1 && nextY >= 105 && nextY <= 115) {
    msg = "You exit the room and return to the foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 795;
    nextY_out = 225;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  if (area === 'WesternWarpRoom' && direction === 'East' && nextX >= currentDims.width && nextY >= 0 && nextY <= 15) {
    msg = "The colors of the picture engulf you. You find yourself on a wide brick path leading towards a distant farm.";
    nextArea = 'WesternTarsisEffect';
    nextX_out = 1090; // Start at east end of westward path
    nextY_out = 10;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending, nextDirection: 'West' };
  } else if (area === 'WesternTarsisEffect' && direction === 'West' && nextX <= 0) {
    msg = "You ride through the open gate and into the red barn. The barn door closes behind you as you arrive at Pablo's Farm.";
    nextArea = 'PablotsFarm';
    nextX_out = 1950; // Arrive at East end of farm 
    nextY_out = 1000; // Centered
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending, nextDirection: 'West' };
  } else if (area === 'WesternWarpRoom' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You exit the Western Warp Room and are back in the Allison's Manor Foyer.";
    nextArea = 'AllisonsFoyer';
    nextX_out = 8; // Centered in x2-x14 door
    nextY_out = 190; 
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // --- 2nd Floor Rooms & Hallways ---
  if (area === 'Allisons2ndFloor') {
    // Gaming Room: x30, y520 to x685, y645
    if (nextX >= 30 && nextX <= 685 && nextY >= 520 && nextY <= 645) {
      msg = "You are in the Gaming Room. A large screen sits at the north end. There are toys, books, and a freezer here.";
    }
    // Arts & Crafts Room: x685, y505 to x685, y520
    if (nextX >= 685 && nextX <= 900 && nextY >= 505 && nextY <= 520) {
      msg = "You enter the Arts and Crafts room. Materials for creation are everywhere.";
    }
    // Tea Room: 300x300 (SE corner)
    if (nextX >= 700 && nextX <= 1000 && nextY >= 1 && nextY <= 300) {
      msg = "You are in the Tea Room. A white tablecloth with colored circles covers the center table. The walls show a beautiful night sky.";
    }
  }

  // 2nd Floor West Door to Elevated Path
  if (area === 'Allisons2ndFloor' && direction === 'West' && nextX <= 10) {
    if (state.isLeverDown) {
      msg = "You pass through the open door onto the elevated path.";
      nextArea = 'ElevatedPath';
      nextX_out = 7; // Center of 15ft path
      nextY_out = 10;
      isBlocked = false;
    } else {
      msg = "The door to the elevated path is closed. You need to pull the lever on the 3rd floor.";
      isBlocked = true;
    }
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  } else if (area === 'ElevatedPath' && direction === 'East' && nextY <= 20) {
    msg = "You return to the manor's second floor.";
    nextArea = 'Allisons2ndFloor';
    nextX_out = 20;
    nextY_out = gridY;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  // Elevated Path to Barn
  if (area === 'ElevatedPath' && direction === 'North' && nextY >= currentDims.height) {
    const hasKey = state.inventory.items.some(i => i.id === 'barn_house_key');
    if (hasKey) {
      msg = "You use the Barn House Key and enter the barn. The large doors swing open with a creak.";
      nextArea = 'Barn';
      nextX_out = 1000; // Center of 2000ft barn
      nextY_out = 10;
      isBlocked = false;
      shouldBark = true;
      barkMsg = "The Poodle Barks Elegantly (Barn Entry)";
      const barkCount = 1;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, barkCount, isRampStep, isDescending };
    } else {
      msg = "The barn door is locked. You need the Barn House Key.";
      isBlocked = true;
      return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
    }
  }

  // Barn to Barn 2nd Floor
  if (area === 'Barn' && direction === 'North' && nextY >= currentDims.height) {
    msg = "You ascend to the second level of the barn. The floor is beautiful ceramic.";
    nextArea = 'Barn2ndFloor';
    nextY_out = 10;
    isBlocked = false;
    return { nextArea, nextX: nextX_out, nextY: nextY_out, nextLevel, nextDoorwayStep, msg, isBlocked, shouldBark, barkMsg, isRampStep, isDescending };
  }

  if (nextDoorwayStep > 0 && nextDoorwayStep === doorwayStep) {
    nextDoorwayStep = 0;
  }

  return {
    nextArea,
    nextX: nextX_out,
    nextY: nextY_out,
    nextLevel,
    nextDoorwayStep,
    msg,
    isBlocked,
    shouldBark,
    barkMsg,
    barkCount: 0, // Fallback if rastaManorResult was null
    isRampStep,
    isDescending,
    nextDirection,
    isLevelComplete
  };
};
