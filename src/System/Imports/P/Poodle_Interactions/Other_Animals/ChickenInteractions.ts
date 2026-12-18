import { MutableRefObject } from 'react';
import { GameState } from '../../../../Logic/Core/Types/GameState';

export function handleChickenBark(
  stateRef: MutableRefObject<GameState>,
  audio: any,
  speak: (msg: string, lang?: string) => void,
  announce: (msg: string) => void,
  isCore?: boolean,
  count?: number,
  areaOverride?: string
) {
  const { ridingAnimal, area } = stateRef.current;
  const targetArea = areaOverride || area;
  
  if (isCore) {
    audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal);
    const animalMsg = "Camreon clucks!";
    if (stateRef.current.notifications.cluck) {
      announce(animalMsg);
    }
  } else {
    // Random cluck sound via bark system
    audio.playPoodleBark(0, 0, 0, targetArea, ridingAnimal);
    const animalMsg = "Camreon clucks!";
    if (stateRef.current.notifications.cluck) {
      announce(animalMsg);
    }
  }
}

export function handleChickenPet(
  stateRef: MutableRefObject<GameState>,
  audio: any,
  speak: (msg: string, lang?: string) => void
) {
  audio.playChickenPetSound();
  speak("You pet Camreon's thick orange comb. She seems to enjoy it.", 'EN_US');
}

export function handleChickenLean(
  stateRef: MutableRefObject<GameState>,
  setGameState: (update: (prev: GameState) => GameState) => void,
  audio: any,
  speak: (msg: string, lang?: string) => void
) {
  setGameState(prev => {
    const next = !prev.isLeaning;
    speak(next ? "You lean forward on Camreon's back. Her head bobs realistically." : "Returning to upright position.", 'EN_US');
    return { ...prev, isLeaning: next };
  });
}

export function handleChickenCollar(
  stateRef: MutableRefObject<GameState>,
  setGameState: (update: (prev: GameState) => GameState) => void,
  audio: any,
  speak: (msg: string, lang?: string) => void
) {
  setGameState(prev => {
    const next = !prev.isGraspingCollar;
    if (next) {
      speak("You grasp Camreon's soft feathers securely.", 'EN_US');
      audio.playFeatherGraspSound();
    } else {
      speak("Releasing your grip on the feathers.", 'EN_US');
    }
    return { ...prev, isGraspingCollar: next };
  });
}
