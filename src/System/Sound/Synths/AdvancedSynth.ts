import { ISynth } from "./ISynth";

export class AdvancedSynth implements ISynth {
  constructor(
    private pannerFactory: (x: number, y: number, z: number) => PannerNode,
    private sfxConnector: (node: AudioNode, hasReverb: boolean) => void
  ) {}

  private isPoodle(animal: string): boolean {
    const poodleNames = [
      'Abigay Rose Kone',
      'Anninne-Amelia Rose Julisus',
      'Abigail',
      'Emerald Rose Kone',
      'Abigail_Marigold_Kenatta',
      'Doria'
    ];
    return poodleNames.includes(animal);
  }

  playPoodleGallop(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Gallop');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      let pitchScale = 1.0;
      if (animal === 'Abigail' || animal === 'Abigail_Marigold_Kenatta') pitchScale = 0.8;
      if (animal === 'Doria') pitchScale = 0.92;
      
      // 1-2-3 Gallop Rhythm (Thumping)
      this.playStep(ctx, now, 0.1, 180 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.08, 0.1, 150 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.2, 0.1, 120 * pitchScale, hasReverb);
    } else {
      // Single grass swish per 400ms
      this.playGrassSwish(ctx, now, 0.3, hasReverb);
    }
  }

  playPoodleWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Walk');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      const pitchScale = animal === 'Abigail' ? 0.8 : 1.0;
      // Thumping walk sound
      this.playStep(ctx, now, 0.2, 160 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.2, 0.15, 140 * pitchScale, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.2, hasReverb);
    }
  }

  playPoodleSlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'SlowWalk');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      const pitchScale = animal === 'Abigail' ? 0.8 : 1.0;
      // Thumping sound
      this.playStep(ctx, now, 0.3, 150 * pitchScale, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.15, hasReverb);
    }
  }

  playPoodleVerySlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'VerySlowWalk');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      const pitchScale = animal === 'Abigail' ? 0.8 : 1.0;
      // Nyhabinghi Rhythm: Boom-Boom-Clap
      this.playStep(ctx, now, 0.15, 150 * pitchScale, hasReverb);        // Boom
      this.playStep(ctx, now + 0.15, 0.15, 150 * pitchScale, hasReverb);   // Boom
      this.playStep(ctx, now + 0.3, 0.1, 400 * pitchScale, hasReverb);    // Clap/Sharp
    } else {
      this.playGrassSwish(ctx, now, 0.1, hasReverb);
    }
  }

  playPoodleCanter(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Canter');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      const pitchScale = animal === 'Abigail' ? 0.8 : 1.0;
      // 3-beat rhythm
      this.playStep(ctx, now, 0.1, 200 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.15, 0.1, 180 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.4, 0.1, 220 * pitchScale, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.3, hasReverb);
    }
  }

  playPoodleTrot(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Trot');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      const pitchScale = animal === 'Abigail' ? 0.8 : 1.0;
      // 2-beat rhythm
      this.playStep(ctx, now, 0.1, 220 * pitchScale, hasReverb);
      this.playStep(ctx, now + 0.25, 0.1, 200 * pitchScale, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.25, hasReverb);
    }
  }

  playPoodleScoot(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Scoot');
      });
      return;
    }
    const now = ctx.currentTime;
    if (surfaceType === 'hard') {
      this.playStep(ctx, now, 0.3, 300, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.4, hasReverb);
    }
  }

  playRunningJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalVocal }) => {
        playAnimalVocal(ctx, (n, r) => this.sfxConnector(n, r), animal, hasReverb);
      });
    }
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.4, 600, hasReverb);
  }

  playJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalVocal }) => {
        playAnimalVocal(ctx, (n, r) => this.sfxConnector(n, r), animal, hasReverb);
      });
    }
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.4, 700, hasReverb);
  }

  playElegantBark(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, disableInternalEcho: boolean, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    this.playStep(ctx, now, 0.1, 900, hasReverb);
  }

  playPoodleThump(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
      import('./AnimalSynthLogic').then(({ playAnimalThump }) => {
        playAnimalThump(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 0.85);
      });
      return;
    }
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
