export function playCamreonMovement(
  ctx: AudioContext, 
  sfxConnector: (node: AudioNode, hasReverb: boolean) => void, 
  surfaceType: 'hard' | 'soft',
  hasReverb: boolean,
  volumeScale: number = 1.0,
  time: number
) {
  // Premium Realistic Chicken Movement (Clicky/Scratchy footsteps)
  const playThump = (ctx: AudioContext, sfxConnector: any, time: number, vol: number, freq: number, reverb: boolean, duration: number = 0.1) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc1.type = 'sine';
    osc2.type = 'triangle';
    
    osc1.frequency.setValueAtTime(freq, time);
    osc1.frequency.exponentialRampToValueAtTime(10, time + duration);
    
    osc2.frequency.setValueAtTime(freq * 1.5, time);
    osc2.frequency.exponentialRampToValueAtTime(20, time + duration);
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol * 1.2, time + 0.002); // 20% Amplification
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    
    osc1.connect(gain);
    osc2.connect(gain);
    sfxConnector(gain, reverb);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  };

  const playGrassSwish = (ctx: AudioContext, sfxConnector: any, time: number, vol: number, reverb: boolean) => {
    const bufferSize = ctx.sampleRate * 0.1;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2000, time);
    
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol * 1.2, time + 0.005); // 20% Amplification
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.1);
    
    source.connect(filter);
    filter.connect(gain);
    sfxConnector(gain, reverb);
    source.start(time);
  };

  if (surfaceType === 'hard') {
    playThump(ctx, sfxConnector, time, 0.15 * volumeScale, 200, hasReverb, 0.04);
  } else {
    playGrassSwish(ctx, sfxConnector, time, 0.25 * volumeScale, hasReverb);
  }
}
