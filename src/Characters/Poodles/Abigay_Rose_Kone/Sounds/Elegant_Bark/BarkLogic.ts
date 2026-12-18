/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: Abigay's Elegant Bark Rhythm and Acoustic Realism.
 */

export const POODLE_BARK_MSG = "A Poodle Barks Elegantly";

/**
 * Abigay's Elegant Bark Rhythm
 */
export function playElegantBark(
  ctx: AudioContext, 
  sfxGain: GainNode, 
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0, 
  y: number = 0, 
  z: number = 0,
  disableInternalEcho: boolean = false,
  isInternalReverbEnabled: boolean = false,
  disableDescendingPitch: boolean = false,
  basePitch: number = 900
) {
  const now = ctx.currentTime;
  
  // Realistic Miniature/Toy poodle bark: Multi-layered sharp "yip"
  const createYip = (delay: number, pitch: number, volume: number, isEcho: boolean = false, disableDescendingPitch: boolean = false) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch, now + delay);
    if (!disableDescendingPitch) {
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, now + delay + 0.08);
    }
    
    gain.gain.setValueAtTime(0, now + delay);
    gain.gain.linearRampToValueAtTime(isEcho ? volume * 0.5 : volume, now + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.08);
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(pitch, now + delay);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(sfxGain);
    
    osc.start(now + delay);
    osc.stop(now + delay + 0.08);
  };

  /**
   * REALISM UPGRADE (100% 64-bit Premium)
   * Adds acoustic depth, breath/noise puff, and harmonic body
   * while preserving the original crafted elegant yip.
   */
  const createRealismLayer = (delay: number, pitch: number, volume: number, isEcho: boolean = false) => {
    // Noise Layer (Breath/Aspirated Bark) - Adds texture
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(pitch * 1.5, now + delay);
    noiseFilter.Q.setValueAtTime(1.2, now + delay);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now + delay);
    noiseGain.gain.linearRampToValueAtTime(isEcho ? volume * 0.12 : volume * 0.28, now + delay + 0.005);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.1);
    
    // Harmonic Body Layer (Warmth) - Adds acoustic depth
    const bodyOsc = ctx.createOscillator();
    const bodyOsc2 = ctx.createOscillator();
    bodyOsc.type = 'triangle';
    bodyOsc2.type = 'sine';
    
    bodyOsc.frequency.setValueAtTime(pitch * 0.5, now + delay);
    bodyOsc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + delay + 0.1);
    
    bodyOsc2.frequency.setValueAtTime(pitch * 0.25, now + delay);
    
    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0, now + delay);
    bodyGain.gain.linearRampToValueAtTime(isEcho ? volume * 0.22 : volume * 0.45, now + delay + 0.012);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.1);

    const panner = createPanner(x, y, z);
    
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(panner);
    
    bodyOsc.connect(bodyGain);
    bodyOsc2.connect(bodyGain);
    bodyGain.connect(panner);
    
    panner.connect(sfxGain);
    
    noise.start(now + delay);
    noise.stop(now + delay + 0.12);
    bodyOsc.start(now + delay);
    bodyOsc2.start(now + delay);
    bodyOsc.stop(now + delay + 0.12);
    bodyOsc2.stop(now + delay + 0.12);
  };

  const p2 = basePitch - 50;

  // Main bark - Amplified by 2.5%
  createYip(0, basePitch, 0.5125, false, disableDescendingPitch);
  createRealismLayer(0, basePitch, 0.5125);

  createYip(0.01, p2, 0.41, false, disableDescendingPitch);
  createRealismLayer(0.01, p2, 0.41);

  // Echoes (if not disabled) - Amplified by 2.5%
  if (!disableInternalEcho) {
    const echoVolume = isInternalReverbEnabled ? 0.3075 : 0.205;
    createYip(0.15, basePitch, echoVolume, true, disableDescendingPitch);
    createRealismLayer(0.15, basePitch, echoVolume, true);

    createYip(0.3, basePitch, echoVolume * 0.5, true, disableDescendingPitch);
    createRealismLayer(0.3, basePitch, echoVolume * 0.5, true);
  }
}

/**
 * Legacy Poodle Bark Alias
 */
export const playPoodleBark = playElegantBark;
