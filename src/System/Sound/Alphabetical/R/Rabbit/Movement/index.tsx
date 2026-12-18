import { SoundContext } from '../../../SoundContext';

/**
 * 64-bit Premium Realistic Rabbit Jump Sound (No clicks or pops, precise mathematical curves)
 */
export async function playRabbitJumpSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  
  // Sine spring sweep
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.18);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.096, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + 0.18);
  
  // Low-frequency body thump
  const tOsc = ctx.createOscillator();
  const tGain = ctx.createGain();
  const tPanner = createPanner(x, y, z);
  tOsc.type = 'triangle';
  tOsc.frequency.setValueAtTime(55, now);
  tOsc.frequency.exponentialRampToValueAtTime(15, now + 0.09);
  
  tGain.gain.setValueAtTime(0, now);
  tGain.gain.linearRampToValueAtTime(0.192, now + 0.005);
  tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
  
  tOsc.connect(tGain);
  tGain.connect(tPanner);
  tPanner.connect(sfxGain);
  
  tOsc.start(now);
  tOsc.stop(now + 0.09);
}

/**
 * 64-bit Premium Realistic Rabbit Move Sound
 */
export async function playRabbitMoveSound(contextState: any, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain } = contextState;
  const now = ctx.currentTime;
  for (let i = 0; i < 2; i++) {
    const time = now + i * 0.14;
    contextState.playThump(time, x, y, z);
    
    // Smooth, filtered brush/rustle sound
    const noise = ctx.createBufferSource();
    const duration = 0.05;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let j = 0; j < buffer.length; j++) {
      data[j] = Math.random() * 2 - 1;
    }
    noise.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(950, time);
    
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(0.018, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    
    noise.connect(filter);
    filter.connect(g);
    g.connect(sfxGain);
    
    noise.start(time);
    noise.stop(time + duration);
  }
}

/**
 * 64-bit Premium Realistic Running Jump Sound
 */
export async function playRunningJumpSound(context: SoundContext, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  osc.type = 'sine';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.28);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.42, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + 0.28);
}
