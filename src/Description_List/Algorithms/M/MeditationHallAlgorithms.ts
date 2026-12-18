
export const getMeditationHallDescription = (x: number, y: number, direction: string): string => {
  if (y <= 10) return "You are at the South wall of the Meditation Hall. Magnificent rainbow glass doors lead to the Garden of Peace.";
  if (y >= 1990) return "You are at the North wall of the Meditation Hall. The Tarsis sliding door leads to the Simulated Garden Area.";
  
  return `You are in the 2000x2000 foot Meditation Hall. Position: ${x}x, ${y}y. Facing ${direction.toLowerCase()}.`;
};

export const getMeditationHallAhead = (x: number, y: number, direction: string): string => {
  if (direction === 'North') {
    const dist = 2000 - y;
    if (x >= 990 && x <= 1010) return `The Simulated Garden Area is ${dist} paces ahead.`;
    return `The North wall is ${dist} paces ahead.`;
  }
  if (direction === 'South') {
    if (x >= 990 && x <= 1010) return `The Back Porch and Garden are ${y} paces ahead.`;
    return `The South wall is ${y} paces ahead.`;
  }
  if (direction === 'East') return `The East boundary is ${2000 - x} paces ahead.`;
  if (direction === 'West') {
    if (y >= 1 && y <= 20) return `The archway leading to the Meditation Hall's Library is ${x} paces ahead.`;
    return `The West boundary is ${x} paces ahead.`;
  }
  return "";
};

export const getLibraryDescription = (x: number, y: number, direction: string): string => {
  return `You are in the Meditation Hall's Library, a 200x480 space. Position: ${x}x, ${y}y. Facing ${direction.toLowerCase()}. Polished wood shelves line the North wall.`;
};

export const getLibraryAhead = (x: number, y: number, direction: string): string => {
  if (direction === 'East') {
    if (y >= 1 && y <= 20) return `The archway back to the Meditation Hall is ${200 - x} paces ahead.`;
  }
  if (direction === 'West') return `The West boundary towards the Lobby is ${x} paces ahead.`;
  return `The boundary is ahead.`;
};
