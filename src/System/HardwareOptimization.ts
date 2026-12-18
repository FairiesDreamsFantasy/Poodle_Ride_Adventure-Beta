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
  // Disable expensive scaling and smoothing on potential low-spec nodes
  ctx.imageSmoothingEnabled = false;
  
  // If the device is detected as legacy (low RAM or mobile iPad/iPhone), 
  // stub shadow properties on the context to completely bypass expensive multi-pass Gaussian blur cycles.
  try {
    const profile = detectHardwareProfile();
    if (profile.isLegacy) {
      Object.defineProperty(ctx, 'shadowBlur', {
        get: () => 0,
        set: () => {},
        configurable: true
      });
      Object.defineProperty(ctx, 'shadowColor', {
        get: () => 'transparent',
        set: () => {},
        configurable: true
      });
    }
  } catch (e) {
    // Graceful fallback if browser engine restricts redefining context properties
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
  }
}
