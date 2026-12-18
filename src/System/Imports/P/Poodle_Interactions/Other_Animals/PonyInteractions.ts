import { GameState } from '../../../../Logic/GameLogic';
import { SoundManager } from '../../../../Sound/SoundManager';

export function handlePonyBark(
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
    const animalMsg = "The Pink Pony neighs.";
    if (stateRef.current.notifications.bark) {
      announce(animalMsg);
    }
  }
}

export function handlePonyPet(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  audio.playPetSound();
  speak(`You pet ${ridingAnimal}'s soft mane. She stands calm and proud.`, 'EN_US');
}

export function handlePonyLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isLeaning;
  const { ridingAnimal } = stateRef.current;
  if (next) audio.playLeanForwardSound();
  else audio.playReturnUprightSound();
  speak(next ? `Leaning forward towards ${ridingAnimal}'s head.` : "Returning to upright position.", 'EN_US');
  setGameState(prev => ({ ...prev, isLeaning: next }));
}

export function handlePonyCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  speak(`The ${ridingAnimal} does not wear a collar, in strict accordance with the guidelines.`);
}
