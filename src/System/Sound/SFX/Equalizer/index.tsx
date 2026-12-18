import { SFX_Equalizer_General } from './General';

/**
 * SFX Equalizer System
 */
export const SFX_Equalizer = {
  createEqualizer(ctx: AudioContext) {
    const low = ctx.createBiquadFilter();
    low.type = 'lowshelf';
    
    const mid = ctx.createBiquadFilter();
    mid.type = 'peaking';
    
    const high = ctx.createBiquadFilter();
    high.type = 'highshelf';
    
    const nodes = { low, mid, high };
    SFX_Equalizer_General.applyDefaultSettings(nodes);
    
    // Connect them in series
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
