import { HardSurfacesConfig } from './General';

export function isHardSurfaceArea(area: string): boolean {
  return HardSurfacesConfig.areas.includes(area);
}
