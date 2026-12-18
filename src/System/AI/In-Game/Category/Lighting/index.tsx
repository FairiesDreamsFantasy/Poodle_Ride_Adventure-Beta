import { EnvironmentalContext } from '../../General';

/**
 * AI-Driven Lighting System
 */
export const InGame_Lighting_AI = {
  getLightingDirectives(ctx: EnvironmentalContext) {
    let mode: 'Day' | 'Evening' | 'Night' = 'Day';
    let intensity = 1.0;
    let colorTemp = 6500; // Kelvin

    // Base mode calculation (Internalizing the Logic from Time.ts)
    if (ctx.hour >= 21 || ctx.hour < 4) {
      mode = 'Night';
      intensity = 0.3;
      colorTemp = 4000;
    } else if (ctx.hour >= 18 && ctx.hour < 21) {
      mode = 'Evening';
      intensity = 0.7;
      colorTemp = 3000;
    }

    // Indoor overrides
    if (!ctx.isOutdoor) {
      intensity *= 1.2; // Artificial lights are brighter than moonlight indoors
      if (mode === 'Night') {
        colorTemp = 2700; // Warm indoor night lighting
      }
    }

    return {
      mode,
      intensity,
      colorTemp,
      exposure: ctx.isOutdoor ? 1.0 : 1.2
    };
  }
};
