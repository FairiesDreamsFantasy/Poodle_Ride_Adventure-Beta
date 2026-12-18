import { SoundContext } from '../../../../SoundContext';

export async function playPonyJump(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await context.playWithSynth('playPonyJump', area, x, y, z);
}
