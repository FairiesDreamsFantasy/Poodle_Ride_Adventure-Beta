/**
 * BGM Equalizer General Logic
 */
export const BGM_Equalizer_General = {
  applyDefaultSettings(nodes: { low: BiquadFilterNode; mid: BiquadFilterNode; high: BiquadFilterNode }) {
    nodes.low.frequency.value = 250;
    nodes.low.gain.value = 0;
    
    nodes.mid.frequency.value = 1000;
    nodes.mid.gain.value = 0;
    nodes.mid.Q.value = 0.7;
    
    nodes.high.frequency.value = 4000;
    nodes.high.gain.value = 0;
  }
};
