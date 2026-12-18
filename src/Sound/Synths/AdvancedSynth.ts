import { ISynth } from "./ISynth";

export class AdvancedSynth implements ISynth {
  constructor(
    private pannerFactory: (x: number, y: number, z: number) => PannerNode,
    private sfxConnector: (node: AudioNode, hasReverb: boolean) => void
  ) {}

  playPoodleGallop(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // 1-2-3 Gallop Rhythm (Thumping)
      this.playStep(ctx, now, 0.1, 180, hasReverb);
      this.playStep(ctx, now + 0.08, 0.1, 150, hasReverb);
      this.playStep(ctx, now + 0.2, 0.1, 120, hasReverb);
    } else {
      // Single grass swish per 400ms
      this.playGrassSwish(ctx, now, 0.3, hasReverb);
    }
  }

  playPoodleWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // Thumping walk sound
      this.playStep(ctx, now, 0.2, 160, hasReverb);
      this.playStep(ctx, now + 0.2, 0.15, 140, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.2, hasReverb);
    }
  }

  playPoodleSlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // Thumping sound
      this.playStep(ctx, now, 0.3, 150, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.15, hasReverb);
    }
  }

  playPoodleVerySlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // Nyhabinghi Rhythm: Boom-Boom-Clap
      this.playStep(ctx, now, 0.15, 150, hasReverb);        // Boom
      this.playStep(ctx, now + 0.15, 0.15, 150, hasReverb);   // Boom
      this.playStep(ctx, now + 0.3, 0.1, 400, hasReverb);    // Clap/Sharp
    } else {
      this.playGrassSwish(ctx, now, 0.1, hasReverb);
    }
  }

  playPoodleCanter(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // 3-beat rhythm
      this.playStep(ctx, now, 0.1, 200, hasReverb);
      this.playStep(ctx, now + 0.15, 0.1, 180, hasReverb);
      this.playStep(ctx, now + 0.4, 0.1, 220, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.3, hasReverb);
    }
  }

  playPoodleTrot(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      // 2-beat rhythm
      this.playStep(ctx, now, 0.1, 220, hasReverb);
      this.playStep(ctx, now + 0.25, 0.1, 200, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.25, hasReverb);
    }
  }

  playPoodleScoot(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      this.playStep(ctx, now, 0.3, 300, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.4, hasReverb);
    }
  }

  playRunningJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.4, 600, hasReverb);
  }

  playJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.4, 700, hasReverb);
  }

  playElegantBark(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, disableInternalEcho: boolean, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.1, 900, hasReverb);
  }

  playPoodleThump(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      this.playStep(ctx, now, 0.5, 150, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.4, hasReverb);
    }
  }

  private playGrassSwish(ctx: AudioContext, startTime: number, volume: number, hasReverb: boolean) {
    const bufferSize = ctx.sampleRate * 0.3; // Longer duration for richer swish
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    // High-pass filter to remove low-end rumble (realistic for grass)
    const hpFilter = ctx.createBiquadFilter();
    hpFilter.type = 'highpass';
    hpFilter.frequency.setValueAtTime(1200, startTime);
    
    // Band-pass filter for the "swish" character
    const bpFilter = ctx.createBiquadFilter();
    bpFilter.type = 'bandpass';
    bpFilter.frequency.setValueAtTime(2800, startTime);
    bpFilter.frequency.exponentialRampToValueAtTime(1500, startTime + 0.25);
    bpFilter.Q.setValueAtTime(1.8, startTime);
    
    const gain = ctx.createGain();
    // Refined envelope: very quick attack, smooth exponential decay
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume * 0.7, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.28);
    
    noise.connect(hpFilter);
    hpFilter.connect(bpFilter);
    bpFilter.connect(gain);
    this.sfxConnector(gain, hasReverb);
    
    noise.start(startTime);
  }

  private playStep(ctx: AudioContext, startTime: number, duration: number, freq: number, hasReverb: boolean) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 3, startTime + duration);
    
    gain.gain.setValueAtTime(0.15, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    
    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
}
