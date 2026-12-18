import { playAnimalVocal } from '../../../Synths/AnimalSynthLogic';

export async function playGooseHonk(ctx: AudioContext, sfxConnector: any, hasReverb: boolean) {
  playAnimalVocal(ctx, sfxConnector, 'White Goose', hasReverb);
}
