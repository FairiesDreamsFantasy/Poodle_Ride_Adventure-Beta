import { AREA_DIMENSIONS, GRID_SIZE } from '../../../../../../System/Logic/Core/Constants';

export interface CollisionResult {
  isBlocked: boolean;
  wallDesc: string;
}

/**
 * Handles collision logic for Front and Back Porches.
 * Both are precisely 8000 feet wide.
 */
export const handlePorchCollision = (
  area: 'FrontPorch' | 'BackPorch',
  nextX: number,
  nextY: number
): CollisionResult => {
  const currentDims = AREA_DIMENSIONS[area] || { width: 8000, height: 250 };
  let isBlocked = false;
  let wallDesc = "";

  // Precisely 8000 feet wide porches
  // Central door is usually at 4000
  const doorWidth = 10;
  const doorMin = 4000 - doorWidth;
  const doorMax = 4000 + doorWidth;

  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    const isAtMainDoor = (nextY >= currentDims.height || nextY <= 0) && nextX >= doorMin && nextX <= doorMax;
    
    if (isAtMainDoor) {
      isBlocked = false;
    } else {
      isBlocked = true;
      if (nextY >= currentDims.height) wallDesc = `The North boundary of the ${area} is reached.`;
      else if (nextY <= 0) wallDesc = `The South boundary of the ${area} is reached.`;
      else if (nextX >= currentDims.width) wallDesc = `The East end of the ${area} is reached.`;
      else if (nextX <= 0) wallDesc = `The West end of the ${area} is reached.`;
    }
  }

  return { isBlocked, wallDesc };
};
