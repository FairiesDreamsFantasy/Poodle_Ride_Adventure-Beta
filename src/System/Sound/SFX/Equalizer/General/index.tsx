/**
 * SFX Equalizer General Logic
 */
export const SFX_Equalizer_General = {
  applyDefaultSettings(nodes: { low: BiquadFilterNode; mid: BiquadFilterNode; high: BiquadFilterNode }) {
    nodes.low.frequency.value = 320;
    nodes.low.gain.value = 0;
    
    nodes.mid.frequency.value = 1000;
    nodes.mid.gain.value = 0;
    nodes.mid.Q.value = 1;
    
    nodes.high.frequency.value = 3200;
    nodes.high.gain.value = 0;
  }
};
