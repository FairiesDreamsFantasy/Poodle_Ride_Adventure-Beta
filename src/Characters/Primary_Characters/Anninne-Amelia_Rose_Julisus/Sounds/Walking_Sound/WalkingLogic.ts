/**
 * WalkingLogic.ts
 * Logic for Anninne-Amelia's 4-beat nyhabinghi walking rhythm.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */

import { ANNINNE_AMELIA_NYHABINGHI_WALK } from '../../Movements/MovementPowerhouse';

export function playWalk(
  ctx: AudioContext,
  playThump: (time: number, vol: number, pitch: number) => void
) {
  const now = ctx.currentTime;
  const rhythm = ANNINNE_AMELIA_NYHABINGHI_WALK;
  rhythm.timing.forEach((offset, i) => {
    playThump(now + offset, rhythm.volumes[i], rhythm.pitches[i]);
  });
}
