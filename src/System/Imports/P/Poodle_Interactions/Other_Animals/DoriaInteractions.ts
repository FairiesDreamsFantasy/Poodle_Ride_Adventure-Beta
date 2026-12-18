import { GameState } from '../../../../Logic/GameLogic';
import { SoundManager } from '../../../../Sound/SoundManager';

export function handleDoriaBark(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void,
  announce: (t: string) => void,
  isCore: boolean = true,
  count: number = 1,
  areaOverride?: string
) {
  const { ridingAnimal, gridX, gridY, area, poodleBarkType } = stateRef.current;
  const targetArea = areaOverride || area;
  if (isCore) {
    audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal, poodleBarkType);
    const animalMsg = "Doria barks elegantly.";
    if (stateRef.current.notifications.bark) {
      announce(animalMsg);
    }
  }
}

export function handleDoriaPet(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  audio.playPetSound();
  speak(`You pet ${ridingAnimal}. She stands loyal and enjoys your care.`, 'EN_US');
}

export function handleDoriaLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isLeaning;
  if (next) audio.playLeanForwardSound();
  else audio.playReturnUprightSound();
  speak(next ? "You lean forward towards Doria's head. Doria keeps her head at an upright position, but slightly adjusts her head by 25%." : "Returning to upright position.", 'EN_US');
  setGameState(prev => ({ ...prev, isLeaning: next }));
}

export function handleDoriaCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isGraspingCollar;
  if (next) audio.playCollarGraspSound();
  else audio.playDefaultGraspSound();
  const collarDesc = "Doria's gold collar with stars on it.";
  speak(next ? `Grasping ${collarDesc}` : "Returning hands to default position.", 'EN_US');
  setGameState(prev => ({ ...prev, isGraspingCollar: next }));
}
