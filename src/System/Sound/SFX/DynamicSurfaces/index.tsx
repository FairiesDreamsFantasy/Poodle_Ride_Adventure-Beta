import { GARDEN_WARP_ROOM_CONSTANTS } from "../../../../Levels/Level_1/Allisons_Manor/Manor/1st_Floor/Garden_Specific_Warp_Room/GardenWarpRoomConstants";

export function getDynamicSurfaceType(area: string, x: number, y: number): 'hard' | 'soft' | null {
  if (area === 'GardenSpecificWarpRoom') {
    const rug = GARDEN_WARP_ROOM_CONSTANTS.RUG;
    if (x >= rug.X && x <= rug.X + rug.WIDTH && y >= rug.Y && y <= rug.Y + rug.HEIGHT) {
      return 'soft'; // Ride on rug
    }
    return 'hard';
  }
  return null;
}
