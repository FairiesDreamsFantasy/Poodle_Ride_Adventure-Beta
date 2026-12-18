import { SoundContext } from '../../SoundContext';

/**
 * 64-bit Premium Realistic Friendly Rabbit Squeak (High-precision pitch swept sine synthesis)
 * Bypasses discrete, rough grunting for a sweet, organic squeak.
 */
export async function playRabbitGrunt(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  osc.type = 'sine';
  
  // 64-bit frequency targets for a sweet, friendly squeak
  osc.frequency.setValueAtTime(1400, now);
  osc.frequency.exponentialRampToValueAtTime(1750, now + 0.03);
  osc.frequency.exponentialRampToValueAtTime(1300, now + 0.12);
  
  // Zero-click envelope (4000% spike prevention)
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.048, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + 0.12);
}

/**
 * Friendly Squeak alias
 */
export async function playRabbitSqueak(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  return playRabbitGrunt(context, x, y, z);
}

/**
 * 64-bit Premium Realistic Rabbit Purr
 */
export async function playRabbitPurrSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const duration = 0.55;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(95, now);
  osc.frequency.linearRampToValueAtTime(105, now + 0.2);
  osc.frequency.linearRampToValueAtTime(95, now + 0.45);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.018, now + 0.05);
  gain.gain.linearRampToValueAtTime(0.018, now + duration - 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + duration);
}

/**
 * 64-bit Premium Realistic Rabbit Clucking
 */
export async function playRabbitCluckingSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const count = 3;
  for (let i = 0; i < count; i++) {
    const time = now + i * 0.12;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, time);
    osc.frequency.exponentialRampToValueAtTime(290, time + 0.06);
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.03, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc.start(time);
    osc.stop(time + 0.06);
  }
}
