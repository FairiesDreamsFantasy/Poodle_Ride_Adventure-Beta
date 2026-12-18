import { BGM_Panner_General } from './General';

/**
 * BGM Panner System
 */
export const BGM_Panner = {
  createPanner(ctx: AudioContext) {
    const panner = ctx.createStereoPanner();
    BGM_Panner_General.applyDefaultSettings(panner);
    return panner;
  }
};

export * from './General';
