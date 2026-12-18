import { SFX_DSP_General } from './General';

/**
 * SFX DSP System
 */
export const SFX_DSP = {
  createDSP(ctx: AudioContext) {
    const compressor = ctx.createDynamicsCompressor();
    SFX_DSP_General.applyDefaultSettings(compressor, ctx);
    return compressor;
  }
};

export * from './General';
