import { AREA_DIMENSIONS } from '../../../../../../System/Logic/Core/Constants';

export interface CollisionResult {
  isBlocked: boolean;
  wallDesc: string;
}

/**
 * Handles collision logic for East and West Communal Spaces.
 */
export const handleCommunalSpaceCollision = (
  area: 'EastCommunalSpace' | 'WestCommunalSpace',
  nextX: number,
  nextY: number,
  level: 'Floor' | 'Sky' | 'Mezzanine'
): CollisionResult => {
  const currentDims = AREA_DIMENSIONS[area] || { width: 1000, height: 1500 };
  let isBlocked = false;
  let wallDesc = "";

  const isMezzanine = level === 'Mezzanine' || level === 'Sky';

  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    // Communal spaces are large indoor gathering areas
    isBlocked = true;
    const side = area.startsWith('East') ? 'East' : 'West';
    
    if (nextY >= currentDims.height) wallDesc = `The North wall of the ${side} Communal Space is elegantly appointed.`;
    else if (nextY <= 0) wallDesc = `The South wall of the ${side} Communal Space features large double doors.`;
    else if (nextX >= currentDims.width) wallDesc = `The East wall of the ${side} Communal Space is solid and warm.`;
    else if (nextX <= 0) wallDesc = `The West wall of the ${side} Communal Space is solid and warm.`;
  }

  // Mezzanine perimeter
  if (isMezzanine) {
    const margin = 20;
    const onEdge = nextX < margin || nextX > currentDims.width - margin || nextY < margin || nextY > currentDims.height - margin;
    if (onEdge) {
       // Allow movement on the mezzanine walkway
    } else {
       // Central void? For now keep it simple.
    }
  }

  return { isBlocked, wallDesc };
};
