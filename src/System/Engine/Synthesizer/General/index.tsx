/**
 * Synthesizer Engine General System Configurations & Utilities
 */
export interface SynthPreset {
  name: string;
  oscillatorType: OscillatorType;
  baseFrequency: number;
  decayTime: number;
  detune: number;
  gain: number;
}

export const Synth_Presets: Record<string, SynthPreset> = {
  abigay_bark: {
    name: 'Abigay Bark Preset',
    oscillatorType: 'triangle',
    baseFrequency: 400,
    decayTime: 0.15,
    detune: 0,
    gain: 0.5125 // 2.5% above baseline (0.5)
  },
  anninne_amelia_bark: {
    name: 'Anninne-Amelia Bark Preset',
    oscillatorType: 'sine',
    baseFrequency: 450,
    decayTime: 0.15,
    detune: 2,
    gain: 0.5
  },
  doria_bark: {
    name: 'Doria Bark Preset',
    oscillatorType: 'triangle',
    baseFrequency: 368, // 8% lower pitch than Abigay (400 * 0.92 = 368)
    decayTime: 0.15,
    detune: 0,
    gain: 0.55 // solid, stocky gain
  },
  deep_thump: {
    name: 'Deep Footstep Thump',
    oscillatorType: 'sine',
    baseFrequency: 50,
    decayTime: 0.1,
    detune: 0,
    gain: 0.4
  }
};

export const Synthesizer_General = {
  getPreset(name: string): SynthPreset {
    return Synth_Presets[name] || Synth_Presets.deep_thump;
  },

  calculateFrequencyEnvelope(preset: SynthPreset, elapsed: number): number {
    // Scientific exponential ramp calculation
    return preset.baseFrequency * Math.exp(-elapsed * (1 / preset.decayTime));
  }
};
