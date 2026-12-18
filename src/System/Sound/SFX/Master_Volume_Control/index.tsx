import { SFX_MasterVolume_General } from './General';

/**
 * SFX Master Volume Control System
 */
export const SFX_MasterVolume = {
  createMasterVolume(ctx: AudioContext) {
    const gainNode = ctx.createGain();
    SFX_MasterVolume_General.applyDefaultSettings(gainNode);
    return gainNode;
  }
};

export * from './General';
