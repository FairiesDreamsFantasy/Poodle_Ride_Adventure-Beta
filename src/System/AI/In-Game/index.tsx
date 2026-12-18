import { InGame_Sound_AI } from './Category/Sound';
import { InGame_Lighting_AI } from './Category/Lighting';
import { EnvironmentalContext } from './General';

/**
 * In-Game AI System Orchestrator
 * Central intelligence hub for environmental parameters.
 */
export const InGame_AI_System = {
  getEnvironmentalDirectives(ctx: EnvironmentalContext) {
    return {
      audio: InGame_Sound_AI.getAcousticDirectives(ctx),
      lighting: InGame_Lighting_AI.getLightingDirectives(ctx),
      lastAnalysis: Date.now()
    };
  }
};

export * from './General';
export * from './Category/Sound';
export * from './Category/Lighting';
