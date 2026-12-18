import { SoundContext } from '../../../Alphabetical/SoundContext';

/**
 * BGM DSP General Logic
 */
export const BGM_DSP_General = {
  applyDefaultSettings(compressor: DynamicsCompressorNode, ctx: AudioContext) {
    const now = ctx.currentTime;
    compressor.threshold.setValueAtTime(-20, now);
    compressor.knee.setValueAtTime(40, now);
    compressor.ratio.setValueAtTime(4, now);
    compressor.attack.setValueAtTime(0.01, now);
    compressor.release.setValueAtTime(0.1, now);
  }
};
