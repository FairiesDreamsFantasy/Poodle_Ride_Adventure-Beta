import { SoundContext } from '../../../SoundContext';
import { 
  NO_REVERB
} from "../../../../Reverberation_Effects_List";
import {
  getReverbProfileForArea,
  shouldResetReverbForArea,
  getEffectiveEchoState,
  isMeditationArea,
  isInternalReverbEnabled
} from "../../../../Reverberation_Effects_List/Algorithms";
import { playElegantBark } from "../../../../../../Characters/Poodles/Abigay_Rose_Kone/PoodleSounds";
import { playAnninneAmeliaBark } from "../../../../../../Characters/Poodles/Anninne-Amelia_Rose_Julisus/PoodleSounds";

export async function playPoodleBark(
  contextState: any, 
  x: number = 0, 
  y: number = 0, 
  z: number = 0, 
  area: string = 'Foyer', 
  animal: string = 'Abigay Rose Kone', 
  barkType: string = 'Generic'
) {
  try {
    contextState.init();
    const { ctx, sfxGain, reverbDelay } = contextState;
    
    const profile = getReverbProfileForArea(area);
    const hasReverb = profile && profile !== NO_REVERB;
    const disableInternalEcho = profile.disableInternalEcho || false;
    
    if (hasReverb) {
      contextState.setReverbProfile(profile);
    } else if (shouldResetReverbForArea(area)) {
      contextState.setReverbProfile(null);
    }

    const isSpecificMeditationArea = isMeditationArea(area);
    const effectiveDisableInternalEcho = getEffectiveEchoState(area, disableInternalEcho);

    const barkGain = ctx.createGain();
    barkGain.connect(sfxGain);
    if (hasReverb) {
      barkGain.connect(reverbDelay);
    }

    const internalReverbEnabled = isInternalReverbEnabled(area, isSpecificMeditationArea);
    const disableDescendingPitch = false;

    const poodleNames = [
      'Abigay Rose Kone',
      'Anninne-Amelia Rose Julisus',
      'Abigail',
      'Emerald Rose Kone',
      'Doria',
      'Abigail_Marigold_Kenatta'
    ];

    if (animal === 'Anninne-Amelia Rose Julisus') {
      playAnninneAmeliaBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, barkType as any, disableDescendingPitch);
    } else if (animal === 'Abigail' || animal === 'Abigail_Marigold_Kenatta') {
      playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 800);
    } else if (animal === 'Doria') {
      playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 828);
    } else if (animal === 'Emerald Rose Kone') {
      playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch, 760);
    } else {
      playElegantBark(ctx, barkGain, (pX, pY, pZ) => contextState.createPanner(pX, pY, pZ), x, y, z, effectiveDisableInternalEcho, internalReverbEnabled, disableDescendingPitch);
    }
    
    return barkGain;
  } catch (e) {
    console.error("playPoodleBark failed:", e);
  }
}
