import { SoftSurfacesConfig } from './General';

export function isSoftSurfaceArea(area: string): boolean {
  return SoftSurfacesConfig.areas.includes(area);
}
