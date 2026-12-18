import { GameState } from '../../../../Logic/GameLogic';
import { SoundManager } from '../../../../Sound/SoundManager';

export function handleOpossumBark(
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
    const animalMsg = "The Female Opossum chatters happily.";
    if (stateRef.current.notifications.bark) {
      announce(animalMsg);
    }
  }
}

export function handleOpossumPet(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  audio.playPetSound();
  speak(`You gently pet ${ridingAnimal}. She remains calm and peaceful.`, 'EN_US');
}

export function handleOpossumLean(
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

export function handleOpossumLove(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal, area } = stateRef.current;
  audio.playPoodleBark(0, 0, 0, area, ridingAnimal, 'Generic');
  speak(`You show love to the ${ridingAnimal}. She chatters happily in response.`, 'EN_US');
}

export function handleOpossumCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  speak(`The ${ridingAnimal} does not wear a collar, in strict accordance with the guidelines.`);
}
