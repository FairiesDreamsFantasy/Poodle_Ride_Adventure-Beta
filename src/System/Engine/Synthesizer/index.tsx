import { Synthesizer_General, SynthPreset, Synth_Presets } from './General';

/**
 * Synthesizer Engine Orchestrator
 */
export class SynthesizerEngine {
  private activeNodes: Set<AudioScheduledSourceNode> = new Set();

  constructor(private ctx?: AudioContext) {}

  /**
   * Registers a running oscillator or audio source to track performance and support clean shutdowns
   */
  registerActiveSource(node: AudioScheduledSourceNode) {
    this.activeNodes.add(node);
    node.addEventListener('ended', () => {
      this.activeNodes.delete(node);
    });
  }

  /**
   * Gracefully stops all active synthesizer sound sources to prevent feedback or audio glitches
   */
  emergencyStop() {
    this.activeNodes.forEach(node => {
      try {
        node.stop();
      } catch (e) {
        // Already stopped or not started
      }
    });
    this.activeNodes.clear();
  }

  /**
   * Synthesizes a tone based on a preset and schedules it in the AudioContext
   */
  synthesizeTone(ctx: AudioContext, destination: AudioNode, presetName: string, timeOffset: number = 0): void {
    const preset = Synthesizer_General.getPreset(presetName);
    const now = ctx.currentTime + timeOffset;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = preset.oscillatorType;
    osc.detune.setValueAtTime(preset.detune, now);
    
    // Schedule base frequency with exponential decay envelope
    osc.frequency.setValueAtTime(preset.baseFrequency, now);
    osc.frequency.exponentialRampToValueAtTime(preset.baseFrequency * 0.5, now + preset.decayTime);

    // Envelope for gain
    gain.gain.setValueAtTime(preset.gain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + preset.decayTime);

    osc.connect(gain);
    gain.connect(destination);

    this.registerActiveSource(osc);
    osc.start(now);
    osc.stop(now + preset.decayTime);
  }
}

export * from './General';
