export function playCollarGrasp(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playPetting(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.2;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1000, now);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
  source.connect(filter).connect(gain);
  sfxConnector(gain, hasReverb);
  source.start(now);
}

export function playLeaning(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(200, now);
  osc.frequency.exponentialRampToValueAtTime(150, now + 0.3);
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain);
  sfxConnector(gain, hasReverb);
  osc.start(now);
  osc.stop(now + 0.3);
}
