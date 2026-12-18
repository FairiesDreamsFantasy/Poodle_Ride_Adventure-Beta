import { SoundContext } from '../../SoundContext';

export async function playRockingHorse(context: SoundContext, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, createPanner, connectSFX } = context;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.linearRampToValueAtTime(110, now + 0.3);
  osc.frequency.linearRampToValueAtTime(140, now + 0.6);
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.linearRampToValueAtTime(0, now + 0.6);
  const panner = createPanner(x, y, z);
  connectSFX(panner, true);
  osc.connect(filter);
  filter.connect(gain);
  gain.connect(panner);
  osc.start(now);
  osc.stop(now + 0.6);
}
