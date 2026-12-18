import { SFX_Panner_General } from './General';

/**
 * SFX Panner System
 */
export const SFX_Panner = {
  createPanner(ctx: AudioContext) {
    const panner = ctx.createStereoPanner();
    SFX_Panner_General.applyDefaultSettings(panner);
    return panner;
  }
};

export * from './General';
