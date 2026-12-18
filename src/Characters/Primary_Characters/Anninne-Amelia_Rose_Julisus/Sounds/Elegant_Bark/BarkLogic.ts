/**
 * BARK LOGIC
 * Shaded operatic barks and echolocation sonar cues for Anninne-Amelia Rose Julisus.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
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

  if (type === 'BOW') {
    playAnninneAmeliaBow(ctx, sfxGain, createPanner, x, y, z);
  } else {
    // Generic Yip (slightly higher pitch than Abigay: 1000Hz vs 900Hz)
    // Primary "yip"
    createYip(0, 1000, 0.5125, false, disableDescendingPitch);
    createYip(0.01, 950, 0.41, false, disableDescendingPitch);

    // Echoes
    if (!disableInternalEcho) {
      const echoVolume = isInternalReverbEnabled ? 0.3075 : 0.205;
      createYip(0.12, 1000, echoVolume, true, disableDescendingPitch);
      createYip(0.25, 1000, echoVolume * 0.5, true, disableDescendingPitch);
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
