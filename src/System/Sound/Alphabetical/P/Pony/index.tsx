import { playAnimalVocal } from '../../../Synths/AnimalSynthLogic';

export async function playPonyNeigh(ctx: AudioContext, sfxConnector: any, hasReverb: boolean) {
  playAnimalVocal(ctx, sfxConnector, 'Pink Pony', hasReverb);
}
