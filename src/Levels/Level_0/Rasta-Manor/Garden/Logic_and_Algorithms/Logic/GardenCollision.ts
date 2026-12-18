import { GARDEN_OBSTACLES } from "../../../../../../System/Logic/Engine/O/Obstacles";
import { GARDEN_DESCRIPTIONS } from "../../../../../../System/Sound/Description_List/G/Garden";

export const handleGardenCollision = (
  nextX: number,
  nextY: number,
  dims: { width: number, height: number },
  doorMin: number,
  doorMax: number
) => {
  let isBlocked = false;
  let wallDesc = "";

  GARDEN_OBSTACLES.forEach(obs => {
    if (nextX >= obs.xMin && nextX <= obs.xMax && nextY >= obs.yMin && nextY <= obs.yMax) {
      isBlocked = true;
      wallDesc = obs.description;
    }
  });

  // Boundary Check
  const isSouthBarrier = nextY <= 0;
  const isWestBarrier = nextX <= 0;
  const isEastBarrier = nextX >= dims.width;
  const isNorthWall = nextY >= dims.height;

  if (isSouthBarrier || isWestBarrier || isEastBarrier || isNorthWall) {
    if (isNorthWall && nextX >= doorMin && nextX <= doorMax) {
       isBlocked = false;
    } else {
       isBlocked = true;
       if (isSouthBarrier) {
         wallDesc = GARDEN_DESCRIPTIONS.SOUTH_BARRIER;
         // Tarsis Effect Details
         if (nextY <= 40) {
           const facing = nextX > dims.width / 2 ? "East" : "West"; // Simplified for wallDesc
           wallDesc += " Looking down, you see a realistic Tarsis effect of railway tracks down below, with an active subway system, and trains are busy with their schedule. From here, the Garden is visible on your side.";
         }
       }
       else if (isWestBarrier) wallDesc = "You have reached the West barrier of the garden. It protects the lush greenery.";
       else if (isEastBarrier) wallDesc = "You have reached the East barrier of the garden. It protects the lush greenery.";
       else if (isNorthWall) wallDesc = GARDEN_DESCRIPTIONS.NORTH_WALL;
    }
  }

  return { isBlocked, wallDesc };
};
