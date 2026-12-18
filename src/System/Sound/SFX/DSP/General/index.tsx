import { SoundContext } from '../../../Alphabetical/SoundContext';

/**
 * SFX DSP General Logic
 */
export const SFX_DSP_General = {
  applyDefaultSettings(compressor: DynamicsCompressorNode, ctx: AudioContext) {
    const now = ctx.currentTime;
    compressor.threshold.setValueAtTime(-24, now);
    compressor.knee.setValueAtTime(30, now);
    compressor.ratio.setValueAtTime(12, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.25, now);
  }
};
