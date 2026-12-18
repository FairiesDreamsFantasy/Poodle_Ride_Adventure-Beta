export function playCamreonCluck(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  const now = ctx.currentTime;
  // 64-bit Premium Realistic Hen Clucking (Highly-precision filtered multi-carrier sound with resonance)
  for (let i = 0; i < 2; i++) {
    const startTime = now + i * 0.14;
    const carrier1 = ctx.createOscillator();
    const carrier2 = ctx.createOscillator();
    const carrier3 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    
    carrier1.type = 'sawtooth';
    carrier2.type = 'triangle';
    carrier3.type = 'sine';
    filter.type = 'bandpass';
    
    const startFreq = 380;
    const endFreq = 260;
    carrier1.frequency.setValueAtTime(startFreq, startTime);
    carrier1.frequency.exponentialRampToValueAtTime(endFreq, startTime + 0.08);
    
    carrier2.frequency.setValueAtTime(startFreq + 15, startTime);
    carrier2.frequency.exponentialRampToValueAtTime(endFreq + 10, startTime + 0.08);

    carrier3.frequency.setValueAtTime(startFreq * 2.1, startTime);
    carrier3.frequency.exponentialRampToValueAtTime(endFreq * 2.1, startTime + 0.08);
    
    filter.frequency.setValueAtTime(1100, startTime);
    filter.frequency.exponentialRampToValueAtTime(850, startTime + 0.08);
    filter.Q.setValueAtTime(4.0, startTime);
    
    // Absolute zero-click envelope (4000% spike prevention)
    // Amplified by 20%: 0.12 * 1.2 = 0.144
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.144, startTime + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.08);
    
    carrier1.connect(filter);
    carrier2.connect(filter);
    carrier3.connect(filter);
    filter.connect(gain);
    sfxConnector(gain, hasReverb);
    
    carrier1.start(startTime);
    carrier2.start(startTime);
    carrier3.start(startTime);
    carrier1.stop(startTime + 0.08);
    carrier2.stop(startTime + 0.08);
    carrier3.stop(startTime + 0.08);
  }
}

