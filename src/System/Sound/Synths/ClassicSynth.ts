import { ISynth } from "./ISynth";
import { 
  playEmpressAbigaysGallop, 
  playPoodleCanter as playAbigayCanter, 
  playPoodleTrot as playAbigayTrot,
  playPoodleWalk as playAbigayWalk,
  playPoodleSlowWalk as playAbigaySlowWalk,
  playPoodleVerySlowWalk as playAbigayVerySlowWalk
} from "../../../Characters/Poodles/Abigay_Rose_Kone/PoodleSounds";
import { 
  playAnninneAmeliasGallop,
  playPoodleCanter as playAnninneAmeliaCanter,
  playPoodleTrot as playAnninneAmeliaTrot,
  playPoodleWalk as playAnninneAmeliaWalk
} from "../../../Characters/Poodles/Anninne-Amelia_Rose_Julisus/PoodleSounds";

export class ClassicSynth implements ISynth {
  constructor(
    private pannerFactory: (x: number, y: number, z: number) => PannerNode,
    private sfxConnector: (node: AudioNode, hasReverb: boolean) => void
  ) {}

  private playThump(ctx: AudioContext, startTime: number, volume: number, freq: number, hasReverb: boolean) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Use sine wave for a deep, natural thump, not an 8-bit square wave
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, startTime + 0.1);
    
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.1);
    
    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    
    osc.start(startTime);
    osc.stop(startTime + 0.1);
  }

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
    if (animal === 'Anninne-Amelia Rose Julisus') {
      playAnninneAmeliasGallop(ctx, (time, vol, pitch) => this.playThump(ctx, time, vol, pitch, hasReverb));
    } else if (animal === 'Abigail' || animal === 'Abigail_Marigold_Kenatta') {
      // Deeper, stiffer thumps for early variant
      playEmpressAbigaysGallop(ctx, (time, vol, pitch) => this.playThump(ctx, time, vol, pitch * 0.8, hasReverb));
    } else if (animal === 'Doria') {
      // Solid, stocky dog gallop
      playEmpressAbigaysGallop(ctx, (time, vol, pitch) => this.playThump(ctx, time, vol * 1.1, pitch * 0.92, hasReverb));
    } else if (animal === 'Abigay Rose Kone' || animal === 'Emerald Rose Kone') {
      playEmpressAbigaysGallop(ctx, (time, vol, pitch) => this.playThump(ctx, time, vol, pitch, hasReverb));
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Gallop');
      });
    }
  }

  playPoodleCanter(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (animal === 'Anninne-Amelia Rose Julisus') {
      playAnninneAmeliaCanter(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else if (this.isPoodle(animal)) {
      playAbigayCanter(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Canter');
      });
    }
  }

  playPoodleTrot(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (animal === 'Anninne-Amelia Rose Julisus') {
      playAnninneAmeliaTrot(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else if (this.isPoodle(animal)) {
      playAbigayTrot(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Trot');
      });
    }
  }

  playPoodleWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (animal === 'Anninne-Amelia Rose Julisus') {
      playAnninneAmeliaWalk(ctx, (time, vol, pitch) => this.playThump(ctx, time, vol, pitch, hasReverb));
    } else if (this.isPoodle(animal)) {
      playAbigayWalk(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'Walk');
      });
    }
  }

  playPoodleSlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (animal === 'Anninne-Amelia Rose Julisus') {
      const now = ctx.currentTime;
      if (surfaceType === 'hard') {
        this.playThump(ctx, now, 0.35, 50, hasReverb);
      } else {
        this.playGrassSwish(ctx, now, 0.3, hasReverb);
      }
    } else if (this.isPoodle(animal)) {
      playAbigaySlowWalk(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'SlowWalk');
      });
    }
  }

  playPoodleVerySlowWalk(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (animal === 'Anninne-Amelia Rose Julisus') {
      const now = ctx.currentTime;
      if (surfaceType === 'hard') {
        this.playThump(ctx, now, 0.3, 50, hasReverb);
        this.playThump(ctx, now + 0.15, 0.3, 50, hasReverb);
      } else {
        this.playGrassSwish(ctx, now, 0.2, hasReverb);
      }
    } else if (this.isPoodle(animal)) {
      playAbigayVerySlowWalk(ctx, (node, reverb) => this.sfxConnector(node, reverb), surfaceType, hasReverb);
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalGait }) => {
        playAnimalGait(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 'VerySlowWalk');
      });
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
      this.playThump(ctx, now, 0.3, 60, hasReverb);
    } else {
      this.playGrassSwish(ctx, now, 0.5, hasReverb);
    }
  }

  playRunningJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
       import('./AnimalSynthLogic').then(({ playAnimalVocal }) => {
        playAnimalVocal(ctx, (node, reverb) => this.sfxConnector(node, reverb), animal, hasReverb);
      });
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.3);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playJumpSound(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    if (!this.isPoodle(animal)) {
       import('./AnimalSynthLogic').then(({ playAnimalVocal }) => {
        playAnimalVocal(ctx, (node, reverb) => this.sfxConnector(node, reverb), animal, hasReverb);
      });
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.2);
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playElegantBark(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, disableInternalEcho: boolean): void {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(400, now);
    osc1.frequency.exponentialRampToValueAtTime(300, now + 0.15);
    osc2.frequency.setValueAtTime(600, now);
    osc2.frequency.exponentialRampToValueAtTime(450, now + 0.15);
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    osc1.connect(gain);
    osc2.connect(gain);
    this.sfxConnector(gain, hasReverb);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.15);
    osc2.stop(now + 0.15);
  }

  playPoodleThump(ctx: AudioContext, destination: AudioNode, surfaceType: 'hard' | 'soft', hasReverb: boolean, area: string, animal: string = 'Abigay Rose Kone'): void {
    const now = ctx.currentTime;
    if (this.isPoodle(animal)) {
      if (surfaceType === 'hard') {
        this.playThump(ctx, now, 0.5, 45, hasReverb);
      } else {
        this.playGrassSwish(ctx, now, 0.6, hasReverb);
      }
    } else {
      import('./AnimalSynthLogic').then(({ playAnimalThump }) => {
        playAnimalThump(ctx, (n, r) => this.sfxConnector(n, r), animal, surfaceType, hasReverb, 0.8);
      });
    }
  }

  private playGrassSwish(ctx: AudioContext, startTime: number, volume: number, hasReverb: boolean) {
    const bufferSize = ctx.sampleRate * 0.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    // High-pass filter to remove low-end rumble for a cleaner grass swish
    const hpFilter = ctx.createBiquadFilter();
    hpFilter.type = 'highpass';
    hpFilter.frequency.setValueAtTime(800, startTime);
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, startTime);
    filter.frequency.exponentialRampToValueAtTime(1000, startTime + 0.12);
    filter.Q.setValueAtTime(1.2, startTime);
    
    const gain = ctx.createGain();
    // Refined envelope: quick attack, natural decay
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(volume * 0.55, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);
    
    noise.connect(hpFilter);
    hpFilter.connect(filter);
    filter.connect(gain);
    this.sfxConnector(gain, hasReverb);
    
    noise.start(startTime);
  }

  private playStep(ctx: AudioContext, startTime: number, duration: number, freq: number, hasReverb: boolean) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, startTime + duration);
    
    gain.gain.setValueAtTime(0.1, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    
    osc.connect(gain);
    this.sfxConnector(gain, hasReverb);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
}
