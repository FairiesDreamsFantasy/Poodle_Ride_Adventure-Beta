
import { SoundContext } from '../SoundContext';
import { playRabbitGrunt, playRabbitPurrSound, playRabbitCluckingSound, playRabbitSqueak } from './Rabbit/Rabbit';
import { playRabbitJumpSound, playRabbitMoveSound, playRunningJumpSound } from './Rabbit/Movement';

export const R_Sounds = {
  async playRabbitGrunt(context: SoundContext) {
    return playRabbitGrunt(context);
  },

  async playRabbitSqueak(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playRabbitSqueak(context, x, y, z);
  },

  async playRabbitJumpSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playRabbitJumpSound(context, x, y, z);
  },

  async playRunningJumpSound(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
    return playRunningJumpSound(context, area, x, y, z);
  },

  async playRockingHorse(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, createPanner, connectSFX } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.linearRampToValueAtTime(120, now + 0.2);
    osc.frequency.linearRampToValueAtTime(150, now + 0.4);
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
    gain.gain.linearRampToValueAtTime(0, now + 0.4);
    const panner = createPanner(x, y, z);
    connectSFX(panner, true);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    osc.start(now);
    osc.stop(now + 0.4);
  },

  async playRockingGoat(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, createPanner, connectSFX } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.25);
    osc.frequency.linearRampToValueAtTime(180, now + 0.5);
    filter.type = 'lowpass';
    filter.frequency.value = 1000;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
    gain.gain.linearRampToValueAtTime(0, now + 0.5);
    const panner = createPanner(x, y, z);
    connectSFX(panner, true);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    osc.start(now);
    osc.stop(now + 0.5);
  },

  async playRailwayRumble(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const duration = 3.0;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(40, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + duration);
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0.03, now + duration / 2);
    gain.gain.linearRampToValueAtTime(0.01, now + duration);
    osc.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    osc.start();
    osc.stop(now + duration);
  },

  async playRibbonGraspSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2000, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    noise.start();
  },

  async playReturnUprightSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(600, now + 0.15);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    noise.start();
  },

  async playRampAscend(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(450, now + 0.15);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    osc.start();
    osc.stop(now + 0.15);
  },

  async playRampDescend(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.15);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    osc.start();
    osc.stop(now + 0.15);
  },

  async playRampBeep(context: SoundContext, step: number, isDescending: boolean = false, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    const baseFreq = isDescending ? 880 : 440;
    const freqStep = 110;
    const freq = isDescending ? baseFreq - (step - 1) * freqStep : baseFreq + (step - 1) * freqStep;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    osc.start();
    osc.stop(now + 0.1);
  },

  async playRabbitMoveSound(contextState: any, x: number = 0, y: number = 0, z: number = 0) {
    return playRabbitMoveSound(contextState, x, y, z);
  },

  async playRabbitPurrSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playRabbitPurrSound(context, x, y, z);
  },

  async playRabbitCluckingSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0, count: number = 3) {
    return playRabbitCluckingSound(context, x, y, z);
  },

  startReggae(contextState: any) {
    const { ctx, musicGain } = contextState;
    if (contextState.musicInterval) return;
    const tempo = 120;
    const beatTime = 60 / tempo;
    contextState.lastScheduledTime = ctx.currentTime;
    
    const playBass = (time: number, freq: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.01, time + beatTime * 0.8);
      osc.connect(gain);
      gain.connect(musicGain);
      osc.start(time);
      osc.stop(time + beatTime * 0.8);
    };

    const schedule = () => {
      while (contextState.lastScheduledTime < ctx.currentTime + 0.5) {
        playBass(contextState.lastScheduledTime, 55);
        contextState.lastScheduledTime += beatTime * 4;
      }
    };
    contextState.musicInterval = setInterval(schedule, 100);
  },

  stopReggae(contextState: any) {
    if (contextState.musicInterval) {
      clearInterval(contextState.musicInterval);
      contextState.musicInterval = null;
    }
  }
};
