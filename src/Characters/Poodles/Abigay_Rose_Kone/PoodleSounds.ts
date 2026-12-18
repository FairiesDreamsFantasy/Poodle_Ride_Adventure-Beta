import { ISynth } from '../../../System/Sound/Synths/ISynth';
export type { GallopRhythm } from './Animations/Movements/MovementPowerhouse';
export { CLASSIC_GALLOP, MODERN_GALLOP, getGallopRhythm } from './Animations/Movements/MovementPowerhouse';

/**
 * PoodleSounds.ts
 * Centralized directory for Abigay's iconic sounds, isolated from the main game loop.
 */

export { POODLE_BARK_MSG, playElegantBark, playPoodleBark } from './Sounds/Elegant_Bark/BarkLogic';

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
export { playNyhabinghiWalk as playPoodleWalk } from './Sounds/Walking_Sound/WalkingLogic';

// -----------------------------------------------------------------------------
// Poodle Slow Walk
// -----------------------------------------------------------------------------
export { playSlowWalk as playPoodleSlowWalk } from './Sounds/Slow_Walk_Sound/SlowWalkLogic';

// -----------------------------------------------------------------------------
// Poodle Very Slow Walk
// -----------------------------------------------------------------------------
export { playVerySlowWalk as playPoodleVerySlowWalk } from './Sounds/Very_Slow_Walk_Sound/VerySlowWalkLogic';

// -----------------------------------------------------------------------------
// Poodle Canter
// -----------------------------------------------------------------------------
export { playCanter as playPoodleCanter } from './Sounds/Canter_Sound/CanterLogic';

// -----------------------------------------------------------------------------
// Poodle Trot
// -----------------------------------------------------------------------------
export { playTrot as playPoodleTrot } from './Sounds/Trot_Sounds/TrotLogic';

// -----------------------------------------------------------------------------
// Grassy Swish (Secondary Gallop Sound - Garden)
// Refined for realism: Single swish per 400ms gallop movement/rhythm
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


