export function playClassicHenCluck(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  for (let i = 0; i < 2; i++) {
    const startTime = now + i * 0.15;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(400, startTime);
    osc.frequency.exponentialRampToValueAtTime(300, startTime + 0.1);
    gain.gain.setValueAtTime(0.07, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.1);
    osc.connect(gain);
    sfxConnector(gain, hasReverb);
    osc.start(startTime);
    osc.stop(startTime + 0.1);
  }
}
export * from './General';
