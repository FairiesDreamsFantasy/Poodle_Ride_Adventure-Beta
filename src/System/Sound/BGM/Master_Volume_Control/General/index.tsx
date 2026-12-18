/**
 * BGM Master Volume Control General Logic
 */
export const BGM_MasterVolume_General = {
  applyDefaultSettings(gainNode: GainNode) {
    gainNode.gain.value = 0.5;
  }
};
