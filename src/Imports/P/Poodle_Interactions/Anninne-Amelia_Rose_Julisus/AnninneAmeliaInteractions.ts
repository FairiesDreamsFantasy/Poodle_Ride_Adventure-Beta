import { GameState } from '../../../../Logic/GameLogic';
import { SoundManager } from '../../../../Sound/SoundManager';

export function handleAnninneAmeliaBark(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void,
  announce: (t: string) => void,
  isCore: boolean = true,
  count: number = 1,
  areaOverride?: string
) {
  const { area, ridingAnimal, poodleBarkType } = stateRef.current;
  const characterName = 'Anninne-Amelia';
  const customMsg = `${characterName} barks elegantly.`;

  if (isCore || stateRef.current.notifications.bark) {
    const targetArea = areaOverride || area;
    if (count > 1) {
      audio.playMultipleBarks(count, 0, 0, 0, targetArea, ridingAnimal, poodleBarkType);
    } else {
      audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal, poodleBarkType);
    }
  }
  if (stateRef.current.notifications.bark) {
    announce(customMsg);
    speak(customMsg, 'EN_US');
  }
}

export function handleAnninneAmeliaPet(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  audio.playPetSound();
  const furColor = 'red-orange';
  speak(`You pet ${ridingAnimal}'s soft, long ${furColor} fur. She wags her tail happily.`, 'EN_US');
}

export function handleAnninneAmeliaLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isLeaning;
  const { ridingAnimal } = stateRef.current;
  if (next) audio.playLeanForwardSound();
  else audio.playReturnUprightSound();
  speak(next ? `Leaning forward towards ${ridingAnimal}'s warm furry head.` : "Returning to upright position.", 'EN_US');
  setGameState(prev => ({ ...prev, isLeaning: next }));
}

export function handleAnninneAmeliaCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const next = !stateRef.current.isGraspingCollar;
  const { ridingAnimal } = stateRef.current;
  if (next) audio.playCollarGraspSound();
  else audio.playDefaultGraspSound();
  
  const collarDesc = "the gold collar with green and red horizontal diamonds and rainbow borders.";
  
  speak(next ? `Grasping ${collarDesc}` : "Returning hands to default position.", 'EN_US');
  setGameState(prev => ({ ...prev, isGraspingCollar: next }));
}
