/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: Shaded operatic barks and echolocation sonar cues for Anninne-Amelia Rose Julisus.
 */

import { playAnninneAmeliaBow } from '../Elegant_Bow/BowLogic';

/**
 * BARK LOGIC
 * Shaded operatic barks and echolocation sonar cues for Anninne-Amelia Rose Julisus.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */

export const ANNINNE_AMELIA_BARK_MSG = "Arf-arf!";
export const ANNINNE_AMELIA_BOW_MSG = "Bow!";

export function playAnninneAmeliaBark(
  ctx: AudioContext,
  sfxGain: GainNode,
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0,
  y: number = 0,
  z: number = 0,
  disableInternalEcho: boolean = false,
  isInternalReverbEnabled: boolean = false,
  type: 'Generic' | 'BOW' = 'Generic',
  disableDescendingPitch: boolean = false
) {
  const now = ctx.currentTime;
  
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
   * REALISM UPGRADE (60%) 
   * Adds acoustic depth, breath/noise puff, and harmonic body
   * while preserving the original crafted elegant yip.
   */
  const createRealismLayer = (delay: number, pitch: number, volume: number, isEcho: boolean = false) => {
    // Noise Layer (Breath/Aspirated Bark) - Adds texture
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) output[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(pitch * 1.5, now + delay);
    noiseFilter.Q.setValueAtTime(1, now + delay);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now + delay);
    noiseGain.gain.linearRampToValueAtTime(isEcho ? volume * 0.1 : volume * 0.25, now + delay + 0.005);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.07);
    
    // Harmonic Body Layer (Warmth) - Adds acoustic depth
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(pitch * 0.5, now + delay);
    bodyOsc.frequency.exponentialRampToValueAtTime(pitch * 0.4, now + delay + 0.08);
    
    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0, now + delay);
    bodyGain.gain.linearRampToValueAtTime(isEcho ? volume * 0.2 : volume * 0.4, now + delay + 0.01);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.08);

    const panner = createPanner(x, y, z);
    
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(panner);
    
    bodyOsc.connect(bodyGain);
    bodyGain.connect(panner);
    
    panner.connect(sfxGain);
    
    noise.start(now + delay);
    noise.stop(now + delay + 0.08);
    bodyOsc.start(now + delay);
    bodyOsc.stop(now + delay + 0.08);
  };

  if (type === 'BOW') {
    playAnninneAmeliaBow(ctx, sfxGain, createPanner, x, y, z);
  } else {
    // Generic Yip (slightly higher pitch than Abigay: 1000Hz vs 900Hz)
    // Primary "yip"
    createYip(0, 1000, 0.5125, false, disableDescendingPitch);
    createRealismLayer(0, 1000, 0.5125);

    createYip(0.01, 950, 0.41, false, disableDescendingPitch);
    createRealismLayer(0.01, 950, 0.41);

    // Echoes
    if (!disableInternalEcho) {
      const echoVolume = isInternalReverbEnabled ? 0.3075 : 0.205;
      createYip(0.12, 1000, echoVolume, true, disableDescendingPitch);
      createRealismLayer(0.12, 1000, echoVolume, true);

      createYip(0.25, 1000, echoVolume * 0.5, true, disableDescendingPitch);
      createRealismLayer(0.25, 1000, echoVolume * 0.5, true);
    }
  }
}

/**
 * Echolocation Sonar Pulse
 */
export function playEcholocationPulse(
    ctx: AudioContext,
    sfxGain: GainNode,
    createPanner: (x: number, y: number, z: number) => PannerNode,
    x: number = 0,
    y: number = 0,
    z: number = 0
) {
    playAnninneAmeliaBark(ctx, sfxGain, createPanner, x, y, z, false, false, 'BOW');
}
