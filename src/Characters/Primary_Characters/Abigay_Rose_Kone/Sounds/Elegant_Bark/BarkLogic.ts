/**
 * BarkLogic.ts
 * Logic for Abigay's elegant bark.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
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
  disableDescendingPitch: boolean = false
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

  // Main bark - Amplified by 2.5%
  createYip(0, 900, 0.5125, false, disableDescendingPitch);
  createYip(0.01, 850, 0.41, false, disableDescendingPitch);

  // Echoes (if not disabled) - Amplified by 2.5%
  if (!disableInternalEcho) {
    const echoVolume = isInternalReverbEnabled ? 0.3075 : 0.205;
    createYip(0.15, 900, echoVolume, true, disableDescendingPitch);
    createYip(0.3, 900, echoVolume * 0.5, true, disableDescendingPitch);
  }
}

/**
 * Legacy Poodle Bark Alias
 */
export const playPoodleBark = playElegantBark;
