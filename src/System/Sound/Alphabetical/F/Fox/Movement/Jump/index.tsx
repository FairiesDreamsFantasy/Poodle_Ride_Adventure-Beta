import { SoundContext } from '../../../../SoundContext';

export async function playFoxJump(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await context.playWithSynth('playFoxJump', area, x, y, z);
}
