import { SoundContext } from '../../../SoundContext';

export async function playPoodleGallop(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleGallop', area, x, y, z, animal);
}

export async function playPoodleWalk(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleWalk', area, x, y, z, animal);
}

export async function playPoodleSlowWalk(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleSlowWalk', area, x, y, z, animal);
}

export async function playPoodleVerySlowWalk(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleVerySlowWalk', area, x, y, z, animal);
}

export async function playPoodleCanter(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleCanter', area, x, y, z, animal);
}

export async function playPoodleTrot(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleTrot', area, x, y, z, animal);
}

export async function playPoodleScoot(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleScoot', area, x, y, z, animal);
}

export async function playPoodleThump(context: any, area: string = 'Foyer', x: number = 0, y: number = 0, z: number = 0, animal: string = 'Abigay Rose Kone') {
  await context.playWithSynth('playPoodleThump', area, x, y, z, animal);
}
