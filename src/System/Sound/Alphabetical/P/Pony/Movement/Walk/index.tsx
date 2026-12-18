export * from './Slow';
export * from './Very_Slow';
import { SoundContext } from '../../../../SoundContext';

export async function playPonyWalk(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0) {
  await context.playWithSynth('playPonyWalk', area, x, y, z);
}
