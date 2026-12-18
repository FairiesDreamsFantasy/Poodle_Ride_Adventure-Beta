import { SoundContext } from '../Alphabetical/SoundContext';

/**
 * General sound utilities for the system
 */
export const Sound_General = {
  // Add common sound utilities here if needed
  async playButtonClick(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(createPanner(x, y, z)).connect(sfxGain);
    osc.start();
    osc.stop(now + 0.05);
  }
};
