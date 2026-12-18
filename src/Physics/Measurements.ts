/**
 * Measurement_Manager
 * Manages dynamic and static measurements for obstacles and world features.
 */

export interface Measurement {
  id: string;
  name: string;
  width: number; // in units (1 unit = 1 foot)
  height: number;
  depth: number;
  isDynamic: boolean;
}

export const WORLD_MEASUREMENTS: Record<string, Measurement> = {
  RAMP_WIDTH: {
    id: 'ramp_width',
    name: 'Ramp Width',
    width: 8, // 8 feet wide
    height: 25, // 25 feet high
    depth: 20, // 20 feet long (772 to 792)
    isDynamic: false
  },
  FOYER_DIMENSIONS: {
    id: 'foyer_dims',
    name: 'Foyer Dimensions',
    width: 800,
    height: 45, // 45 feet high ceiling
    depth: 800,
    isDynamic: false
  },
  GARDEN_DIMENSIONS: {
    id: 'garden_dims',
    name: 'Garden Dimensions',
    width: 800,
    height: 0, // Open sky
    depth: 800,
    isDynamic: false
  }
};

export function getFootage(units: number): string {
  return `${units} feet`;
}

export function getPerimeter(width: number, depth: number): number {
  return (width + depth) * 2;
}
