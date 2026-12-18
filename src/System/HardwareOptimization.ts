/**
 * Hardware Optimization for Legacy Systems
 * Ensures low RAM and GPU usage.
 */

export interface HardwareProfile {
  isLegacy: boolean;
  targetFPS: number;
  useGPU: boolean;
  ramLimitMB: number;
  isBabylonFree: boolean;
}

export function detectHardwareProfile(): HardwareProfile {
  // Simple detection logic
  const ram = (navigator as any).deviceMemory || 4; // Fallback to 4GB for Firefox/Safari
  const isLegacy = ram <= 4 || /iPad|iPhone|iPod/.test(navigator.userAgent);
  
  return {
    isLegacy,
    targetFPS: isLegacy ? 30 : 60,
    useGPU: !isLegacy,
    ramLimitMB: ram * 1024 * 0.1, // Use only 10% of RAM
    isBabylonFree: true, // Always true for this craftsmanship-first engine
  };
}

export function applyLegacyConstraints(ctx: CanvasRenderingContext2D) {
  // Disable expensive features on legacy systems
  ctx.imageSmoothingEnabled = false;
  // Skip complex shadows or gradients if needed
}
