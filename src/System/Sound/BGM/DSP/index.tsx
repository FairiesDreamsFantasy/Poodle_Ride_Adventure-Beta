import { BGM_DSP_General } from './General';

/**
 * BGM DSP System
 */
export const BGM_DSP = {
  createDSP(ctx: AudioContext) {
    const compressor = ctx.createDynamicsCompressor();
    BGM_DSP_General.applyDefaultSettings(compressor, ctx);
    return compressor;
  }
};

export * from './General';
