import { BGM_Equalizer_General } from './General';

/**
 * BGM Equalizer System
 */
export const BGM_Equalizer = {
  createEqualizer(ctx: AudioContext) {
    const low = ctx.createBiquadFilter();
    low.type = 'lowshelf';
    
    const mid = ctx.createBiquadFilter();
    mid.type = 'peaking';
    
    const high = ctx.createBiquadFilter();
    high.type = 'highshelf';
    
    const nodes = { low, mid, high };
    BGM_Equalizer_General.applyDefaultSettings(nodes);
    
    low.connect(mid);
    mid.connect(high);
    
    return { 
      input: low, 
      output: high, 
      nodes 
    };
  }
};

export * from './General';
