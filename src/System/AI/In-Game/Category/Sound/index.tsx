import { EnvironmentalContext } from '../../General';
import { InGame_Sound_ReverbController } from './Reverb_Controller';

/**
 * AI-Driven Sound System Orchestrator
 */
export const InGame_Sound_AI = {
  getAcousticDirectives(ctx: EnvironmentalContext) {
    const reverbProfile = InGame_Sound_ReverbController.getReverbProfileName(ctx);
    
    // Determine dynamic volume scaling based on time of day (e.g., quieter at night)
    let volumeMultiplier = 1.0;
    if (ctx.hour >= 22 || ctx.hour < 6) {
      volumeMultiplier = 0.7; // Night-time dampening
    } else if (ctx.hour >= 18) {
      volumeMultiplier = 0.9; // Evening softening
    }

    return {
      reverbProfile,
      volumeMultiplier,
      highPassFilter: ctx.isOutdoor ? 100 : 20, // Filter out low-end rumble outdoors
    };
  }
};

export * from './Reverb_Controller';
