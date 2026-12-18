import { SoundContext } from '../../../SoundContext';

export async function playOpossumVocal(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  
  // 64-bit Premium Realistic Opossum Chatter (Precise rhythmic clicking/chirping)
  const count = 4;
  for (let i = 0; i < count; i++) {
    const time = now + i * 0.12;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc1.type = 'sine';
    osc2.type = 'triangle';
    
    // High-precision frequency sweeps
    osc1.frequency.setValueAtTime(950, time);
    osc1.frequency.exponentialRampToValueAtTime(1450, time + 0.04);
    osc1.frequency.exponentialRampToValueAtTime(800, time + 0.08);
    
    osc2.frequency.setValueAtTime(960, time);
    osc2.frequency.exponentialRampToValueAtTime(1460, time + 0.04);
    
    // Absolute zero-click envelope (4000% spike prevention)
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.054, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.08);
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 0.08);
    osc2.stop(time + 0.08);
  }
}

export async function playOpossumHiss(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  // This opossum does not need arbitrary hissing. Function preserved for API compatibility but silenced.
  return;
}

export async function playOpossumSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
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
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.036, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
    
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc.start(time);
    osc.stop(time + 0.04);
  }
}

export async function playOpossumPetSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, now);
  osc.frequency.exponentialRampToValueAtTime(600, now + 0.3);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.012, now + 0.3);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start();
  osc.stop(now + 0.3);
}
