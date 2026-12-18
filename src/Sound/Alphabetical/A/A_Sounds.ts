
import { SoundContext } from '../SoundContext';

export const A_Sounds = {
  async playAmbientChimes(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const frequencies = [1200, 1500, 1800, 2100];
    const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc.start();
    osc.stop(now + 2);
  },

  async playAmbientFarm(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain } = context;
    const now = ctx.currentTime;
    const duration = 5.0;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter); filter.connect(gain); gain.connect(sfxGain);
    noise.start();

    if (Math.random() > 0.5) {
        const chirp = ctx.createOscillator();
        const chirpGain = ctx.createGain();
        chirp.type = 'sine';
        chirp.frequency.setValueAtTime(2500, now);
        chirp.frequency.exponentialRampToValueAtTime(3500, now + 0.1);
        chirpGain.gain.setValueAtTime(0.02, now);
        chirpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        chirp.connect(chirpGain); chirpGain.connect(sfxGain);
        chirp.start(); chirp.stop(now + 0.1);
    }
  },

  async playAmbientStreet(context: SoundContext, x: number = 0, y: number = 0, z: number = 0, volume: number = 0.05, filterFreq: number = 400) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);
    
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    noise.start();
    noise.stop(now + 2);
  },

  async playArchwayReverb(context: SoundContext, x: number = 0, y: number = 0, z: number = 0, volume: number = 0.4) {
    const { ctx, sfxGain, reverbDelay, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(330, now + 0.5);
    
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(reverbDelay);
    panner.connect(sfxGain);
    
    osc.start(now);
    osc.stop(now + 0.8);
  },

  async playAscendingBeep(context: SoundContext, step: number, x: number = 0, y: number = 0, z: number = 0) {
    const { ctx, sfxGain, createPanner } = context;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);

    const freq = 440 + (step * 40);
    osc.frequency.setValueAtTime(freq, now);
    osc.type = 'sine';

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);

    osc.start(now);
    osc.stop(now + 0.1);
  },

  startAmbientGarden(context: SoundContext) {
    // Ambient logic placeholder as per original
  }
};
