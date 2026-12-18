/**
 * POODLE SOUNDS
 * Sound directory for Anninne-Amelia Rose Julisus.
 * [PRESERVED ARTISTIC CRAFT: DO NOT ALTER WITHOUT PERMISSION]
 */

import { ANNINNE_AMELIA_GALLOP, ANNINNE_AMELIA_NYHABINGHI_WALK } from './Movements/MovementPowerhouse';
import { playGallop } from './Sounds/Gallop_Sound/GallopLogic';
import { playWalk } from './Sounds/Walking_Sound/WalkingLogic';

export { playAnninneAmeliaBark } from './Sounds/Elegant_Bark/BarkLogic';
export const playAnninneAmeliasGallop = playGallop;
export const playAnninneAmeliaWalk = playWalk;

// Aliases for the sound manager
export const playPoodleGallop = playGallop;
export const playPoodleWalk = playWalk;

export { playCanter as playPoodleCanter } from './Sounds/Canter_Sound/CanterLogic';
export { playTrot as playPoodleTrot } from './Sounds/Trot_Sounds/TrotLogic';
