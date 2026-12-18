
import { FOYER_DESCRIPTIONS, RUGGED_PLAY_FIELD_DESCRIPTIONS } from '../../../../Logic/GameLogic';

export const getRuggedPlayFieldDescription = (x: number, y: number, direction: string): string => {
  if (x <= 10) return "You are at the West wall of the Rugged Play Field.";
  if (x >= 1990) return "You are at the East wall of the Rugged Play Field.";
  if (y <= 10) return "You are at the South wall of the Rugged Play Field. The pink and white archway to the Simulated Garden Area is here.";
  if (y >= 1990) return "You are at the North wall of the Rugged Play Field. The green and gold striped archway leads back to the Foyer.";
  
  return `You are in the 2000x2000 foot Rugged Play Field. Position: ${x}x, ${y}y. Facing ${direction.toLowerCase()}. ${RUGGED_PLAY_FIELD_DESCRIPTIONS.MAIN || ""}`;
};

export const getRuggedPlayFieldAhead = (x: number, y: number, direction: string): string => {
  if (direction === 'North') {
    const dist = 2000 - y;
    if (x >= 990 && x <= 1010) return `The archway back to the Foyer is ${dist} paces ahead.`;
    return `The North wall is ${dist} paces ahead.`;
  }
  if (direction === 'South') {
    if (x >= 990 && x <= 1010) return `The pink and white archway to the Simulated Garden Area is ${y} paces ahead.`;
    return `The South wall is ${y} paces ahead.`;
  }
  if (direction === 'East') return `The East boundary is ${2000 - x} paces ahead.`;
  if (direction === 'West') return `The West boundary is ${x} paces ahead.`;
  return "";
};
