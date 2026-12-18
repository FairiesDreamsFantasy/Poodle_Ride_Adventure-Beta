
import { SoundContext } from '../SoundContext';
import { playOpossumVocal, playOpossumHiss } from './Opossum/Chatter';
import { playOpossumMoveSound, playOpossumJumpSound, playOpossumHunt } from './Opossum/Movement';

export const O_Sounds = {
  async playOpossumVocal(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playOpossumVocal(context, x, y, z);
  },

  async playOpossumHiss(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playOpossumHiss(context, x, y, z);
  },

  async playOpossumHunt(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playOpossumHunt(context, x, y, z);
  },

  async playOpossumSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const count = 6;
    for (let i = 0; i < count; i++) {
      const time = now + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = createPanner(x, y, z);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1200, time);
      osc.frequency.exponentialRampToValueAtTime(400, time + 0.04);
      gain.gain.setValueAtTime(0.03, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
      
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(sfxGain);
      
      osc.start(time);
      osc.stop(time + 0.04);
    }
  },

  async playOpossumMoveSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playOpossumMoveSound(context, x, y, z);
  },

  async playOpossumJumpSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    return playOpossumJumpSound(context, x, y, z);
  },

  async playOpossumPetSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.3);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc.start();
    osc.stop(now + 0.3);
  }
};
