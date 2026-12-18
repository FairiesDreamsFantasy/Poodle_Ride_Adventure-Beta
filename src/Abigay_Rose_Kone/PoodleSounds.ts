import { ISynth } from '../Sound/Synths/ISynth';

/**
 * PoodleSounds.ts
 * Centralized directory for Abigay's iconic sounds, isolated from the main game loop.
 * Part of the Primary_Characters system for high performance.
 */

export interface GallopRhythm {
  beats: number[]; // relative timing of beats in a cycle
  cycleLength: number; // total units for one full cycle
}

/**
 * Scientific Gallop Rhythm (3-beat gait)
 * Beat 1: Lead leg
 * Beat 2: Opposite hind and lead front
 * Beat 3: Opposite front
 * Followed by a period of suspension.
 */
export const CLASSIC_GALLOP: GallopRhythm = {
  beats: [0, 0.6, 0.9], // 1... 2-3...
  cycleLength: 3.0 // Distance units for one full gallop cycle
};

export const MODERN_GALLOP: GallopRhythm = {
  beats: [0, 0.8, 1.2], // Slightly slower/longer gait for modern mode
  cycleLength: 4.0
};

export const POODLE_BARK_MSG = "A Poodle Barks Elegantly";

export const getGallopRhythm = (isClassicMode: boolean): GallopRhythm => {
  return isClassicMode ? CLASSIC_GALLOP : MODERN_GALLOP;
};

// -----------------------------------------------------------------------------
// Empress Abigay's Gallop (Indoor Foyer)
// -----------------------------------------------------------------------------
export function playEmpressAbigaysGallop(
  ctx: AudioContext, 
  playThump: (time: number, vol: number, pitch: number) => void
) {
  const now = ctx.currentTime;
  // Iconic Gallop Rhythm: 1-2-3 pattern (400ms rhythm)
  playThump(now, 0.25, 55);
  playThump(now + 0.08, 0.3, 50);
  playThump(now + 0.2, 0.5, 45);
}

/**
 * Legacy Poodle Gallop Alias
 */
export const playPoodleGallop = playEmpressAbigaysGallop;

// -----------------------------------------------------------------------------
// Poodle Walk
// -----------------------------------------------------------------------------
export function playPoodleWalk(
  ctx: AudioContext,
  playThump: (time: number, vol: number, pitch: number) => void
) {
  const now = ctx.currentTime;
  // Slower, 2-step rhythm for walking
  playThump(now, 0.2, 50);
  playThump(now + 0.25, 0.25, 45);
}

// -----------------------------------------------------------------------------
// Grassy Swish (Secondary Gallop Sound - Garden)
// -----------------------------------------------------------------------------
export function playGrassySwish(
  ctx: AudioContext, 
  playThump: (time: number, vol: number, pitch: number) => void
) {
  const now = ctx.currentTime;
  // Single grass swish per 400ms gallop movement/rhythm
  const volScale = 0.6;
  playThump(now, 0.4 * volScale, 60);
}

// -----------------------------------------------------------------------------
// Empress Abigay's Gallop (Advanced Synth)
// -----------------------------------------------------------------------------
export function playAdvancedEmpressAbigaysGallop(
  ctx: AudioContext,
  playFMThump: (time: number, freq: number, depth: number) => void
) {
  const now = ctx.currentTime;
  // Iconic Gallop Rhythm for Advanced Synth
  playFMThump(now, 60, 400);
  playFMThump(now + 0.08, 55, 300);
  playFMThump(now + 0.2, 50, 600);
}

/**
 * Legacy Advanced Poodle Gallop Alias
 */
export const playAdvancedPoodleGallop = playAdvancedEmpressAbigaysGallop;

// -----------------------------------------------------------------------------
// Grassy Swish (Advanced Synth)
// -----------------------------------------------------------------------------
export function playAdvancedGrassySwish(
  ctx: AudioContext,
  playFMThump: (time: number, freq: number, depth: number) => void
) {
  const now = ctx.currentTime;
  const volScale = 0.6;
  // Single grass swish per 400ms gallop movement/rhythm
  playFMThump(now, 60, 400 * volScale);
}

// -----------------------------------------------------------------------------
// Abigay's Elegant Bark Rhythm
// -----------------------------------------------------------------------------
export function playElegantBark(
  ctx: AudioContext, 
  sfxGain: GainNode, 
  createPanner: (x: number, y: number, z: number) => PannerNode,
  x: number = 0, 
  y: number = 0, 
  z: number = 0
) {
  const now = ctx.currentTime;
  // Realistic Miniature/Toy poodle bark: Multi-layered sharp "yip"
  const createYip = (delay: number, pitch: number, volume: number, isEcho: boolean = false) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = createPanner(x, y, z);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch, now + delay);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, now + delay + 0.08);
    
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

  // Main bark
  createYip(0, 900, 0.5);
  createYip(0.01, 850, 0.4);

  // Echoes
  createYip(0.15, 900, 0.2, true);
  createYip(0.3, 900, 0.1, true);
}

/**
 * Legacy Poodle Bark Alias
 */
export const playPoodleBark = playElegantBark;
