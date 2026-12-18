/**
 * SFX Master Volume Control General Logic
 */
export const SFX_MasterVolume_General = {
  applyDefaultSettings(gainNode: GainNode) {
    gainNode.gain.value = 0.95;
  }
};
