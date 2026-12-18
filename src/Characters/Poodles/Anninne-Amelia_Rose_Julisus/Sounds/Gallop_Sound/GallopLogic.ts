/**
 * GallopLogic.ts
 * Logic for Anninne-Amelia's iconic 1-2-3 gallop rhythm.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */

import { ANNINNE_AMELIA_GALLOP } from '../../Movements/MovementPowerhouse';

export function playGallop(
  ctx: AudioContext,
  playThump: (time: number, vol: number, pitch: number) => void
) {
  const now = ctx.currentTime;
  const rhythm = ANNINNE_AMELIA_GALLOP;
  rhythm.timing.forEach((offset, i) => {
    playThump(now + offset, rhythm.volumes[i], rhythm.pitches[i]);
  });
}
