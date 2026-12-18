import { SoundContext } from '../../../SoundContext';

/**
 * 64-bit Premium Realistic Opossum Move Sound (Scuttling low-frequency thumps with absolute zero clicking)
 */
export async function playOpossumMoveSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(80, now);
  osc.frequency.exponentialRampToValueAtTime(35, now + 0.1);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.096, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + 0.1);
}

/**
 * 64-bit Premium Realistic Opossum Jump Sound
 */
export async function playOpossumJumpSound(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(95, now);
  osc.frequency.exponentialRampToValueAtTime(280, now + 0.16);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  
  osc.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  osc.start(now);
  osc.stop(now + 0.16);
}

/**
 * 64-bit Premium Realistic Opossum Hunt (Beautiful rustle and hiss sound)
 */
export async function playOpossumHunt(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  const now = ctx.currentTime;
  const duration = 2.0;
  
  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseBuffer.length; i++) {
    const rustle = Math.sin(i * 0.01) * 0.5 + 0.5;
    output[i] = (Math.random() * 2 - 1) * rustle * (1 - i / noiseBuffer.length);
  }
  
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(3000, now);
  filter.Q.setValueAtTime(2, now);
  
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.042, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  noise.start(now);
  noise.stop(now + duration);
  
  const hissOsc = ctx.createOscillator();
  const hissGain = ctx.createGain();
  hissOsc.type = 'triangle';
  hissOsc.frequency.setValueAtTime(5000, now);
  
  hissGain.gain.setValueAtTime(0, now);
  // This opossum does not need arbitrary hissing.
  return;
  
  hissOsc.connect(hissGain);
  hissGain.connect(panner);
  
  hissOsc.start(now);
  hissOsc.stop(now + 0.3);
}
