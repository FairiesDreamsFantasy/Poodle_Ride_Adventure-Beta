/**
 * Foyer Floor Algorithms
 * Specialized description algorithms for the Floor Foyer area in Rasta-Manor.
 */

export const getFloorFoyerSWRectangleDescription = (gridX: number, gridY: number, paces: number): string => {
  return `You are at ${gridX}x, ${gridY}y of the Floor Foyer... inside the southwest rectangle beneath the Sky Foyer. Facing north. The cellar entrance is ${paces} ahead.`;
};

export const getFloorFoyerNorthDoorsAhead = (paces: number): string => {
  return `The high blue doors are ${paces} paces ahead.`;
};

export const getFloorFoyerSouthArchwayAhead = (paces: number): string => {
  return `The green and gold striped archway is ${paces} paces ahead.`;
};

export const getFloorFoyerWestArchwayAhead = (paces: number): string => {
  return `The archway to the grand playground floor is ${paces} paces ahead.`;
};

export const getFoyerBoundaryAhead = (direction: string, paces: number): string => {
  return `The ${direction} boundary is ${paces} paces ahead.`;
};
