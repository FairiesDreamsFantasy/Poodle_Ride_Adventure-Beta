import { playAnimalThump } from '../../../../Synths/AnimalSynthLogic';

export async function playPonyMovement(ctx: AudioContext, sfxConnector: any, surfaceType: 'hard' | 'soft', hasReverb: boolean) {
  playAnimalThump(ctx, sfxConnector, 'Pink Pony', surfaceType, hasReverb);
}
