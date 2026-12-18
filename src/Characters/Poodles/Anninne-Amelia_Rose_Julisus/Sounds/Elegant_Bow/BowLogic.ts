/**
 * Anninne-Amelia's Refined "BOW" Voice Cue
 * An elegant, poodle-like vocalization used for sonic signaling.
 * This is a crafted work of art, prioritizing vocal timbre and elegance.
 */
export function playAnninneAmeliaBow(
  ctx: AudioContext,
  sfxGain: GainNode,
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0,
  y: number = 0,
  z: number = 0
) {
  const now = ctx.currentTime;
  const duration = 0.45;
  const basePitch = 480; // Elegant, slightly higher than a standard deep bow

  const osc = ctx.createOscillator();
  const vibrato = ctx.createOscillator();
  const vibratoGain = ctx.createGain();
  const gain = ctx.createGain();
  const panner = createPanner(x, y, z);
  
  // Operatic Vibrato - essential for her refined voice
  vibrato.frequency.setValueAtTime(5.5, now); 
  vibratoGain.gain.setValueAtTime(basePitch * 0.015, now);
  vibrato.connect(vibratoGain);
  vibratoGain.connect(osc.frequency);
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(basePitch, now);
  // Elegant "Bow" dip: starts steady, dips slightly towards the end
  osc.frequency.exponentialRampToValueAtTime(basePitch * 0.82, now + duration);
  
  // Vocal Formant Filtering for the "Ow" sound
  const filter1 = ctx.createBiquadFilter();
  const filter2 = ctx.createBiquadFilter();
  filter1.type = 'bandpass';
  filter2.type = 'bandpass';
  
  filter1.frequency.setValueAtTime(450, now);
  filter1.Q.setValueAtTime(7, now);
  filter2.frequency.setValueAtTime(850, now);
  filter2.Q.setValueAtTime(7, now);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.55, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  
  osc.connect(filter1);
  osc.connect(filter2);
  filter1.connect(gain);
  filter2.connect(gain);
  gain.connect(panner);
  panner.connect(sfxGain);
  
  vibrato.start(now);
  osc.start(now);
  vibrato.stop(now + duration);
  osc.stop(now + duration);
}
