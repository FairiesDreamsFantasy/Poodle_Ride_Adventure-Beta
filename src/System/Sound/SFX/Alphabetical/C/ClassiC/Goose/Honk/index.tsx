export function playClassicGooseHonk(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';
  osc1.frequency.setValueAtTime(440, now);
  osc1.frequency.linearRampToValueAtTime(450, now + 0.1);
  osc1.frequency.linearRampToValueAtTime(440, now + 0.2);
  osc2.frequency.setValueAtTime(445, now);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(800, now);
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  sfxConnector(gain, hasReverb);
  osc1.start();
  osc2.start();
  osc1.stop(now + 0.3);
  osc2.stop(now + 0.3);
}
