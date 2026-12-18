import { playAnimalVocal } from '../../../Synths/AnimalSynthLogic';

export async function playFoxYip(ctx: AudioContext, sfxConnector: any, hasReverb: boolean) {
  playAnimalVocal(ctx, sfxConnector, 'White Fox', hasReverb);
}
