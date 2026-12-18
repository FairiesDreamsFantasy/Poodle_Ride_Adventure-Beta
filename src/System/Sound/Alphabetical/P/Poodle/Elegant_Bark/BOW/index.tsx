import { SoundContext } from '../../../../SoundContext';
import { playAnninneAmeliaBow } from '../../../../../../../Characters/Poodles/Anninne-Amelia_Rose_Julisus/Sounds/Elegant_Bow/BowLogic';

export async function playPoodleBow(context: any, x: number = 0, y: number = 0, z: number = 0) {
  const { ctx, sfxGain, createPanner } = context;
  playAnninneAmeliaBow(ctx, sfxGain, (pX, pY, pZ) => createPanner(pX, pY, pZ), x, y, z);
}
