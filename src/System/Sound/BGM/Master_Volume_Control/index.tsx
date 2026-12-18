import { BGM_MasterVolume_General } from './General';

/**
 * BGM Master Volume Control System
 */
export const BGM_MasterVolume = {
  createMasterVolume(ctx: AudioContext) {
    const gainNode = ctx.createGain();
    BGM_MasterVolume_General.applyDefaultSettings(gainNode);
    return gainNode;
  }
};

export * from './General';
