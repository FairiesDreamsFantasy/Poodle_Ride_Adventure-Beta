import { GameState } from '../../Logic/GameLogic';
import { SoundManager } from '../../Sound/SoundManager';
import { handleAbigayBark, handleAbigayPet, handleAbigayLean, handleAbigayCollar } from './Poodle_Interactions/Abigay_Rose_Kone/AbigayInteractions';
import { handleAnninneAmeliaBark, handleAnninneAmeliaPet, handleAnninneAmeliaLean, handleAnninneAmeliaCollar } from './Poodle_Interactions/Anninne-Amelia_Rose_Julisus/AnninneAmeliaInteractions';

/**
 * Poodle Interaction library.
 * Part of the "P" section of the modular Imports library.
 * Now modularized into Abigay and Anninne-Amelia specific handlers.
 */

export function handlePoodleBark(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void,
  announce: (t: string) => void,
  msgPrefix: string = "The Poodle Barks Elegantly",
  isCore: boolean = true,
  count: number = 1,
  areaOverride?: string
) {
  const { ridingAnimal, gridX, gridY, area, poodleBarkType } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus';

  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else {
      handleAbigayBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    }
  } else {
    // Non-poodle animal voice
    const areaToUse = areaOverride || area;
    if (isCore) {
      audio.playPoodleBark(gridX, gridY, 0, areaToUse, ridingAnimal, poodleBarkType);
      
      let animalMsg = `${ridingAnimal} makes a sound.`;
      if (ridingAnimal === 'White Goose') animalMsg = "The White Goose honks!";
      else if (ridingAnimal === 'White Rabbit') animalMsg = "The White Rabbit grunts softly.";
      else if (ridingAnimal === 'Pink Pony') animalMsg = "The Pink Pony neighs.";
      else if (ridingAnimal === 'White Fox') animalMsg = "The White Fox yips elegantly.";
      else if (ridingAnimal === 'Female Opossum') animalMsg = "The Female Opossum chatters happily.";

      if (stateRef.current.notifications.bark) {
        announce(animalMsg);
      }
    }
  }
}

export function handlePoodlePet(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaPet(stateRef, audio, speak);
    } else {
      handleAbigayPet(stateRef, audio, speak);
    }
  } else {
    speak(`You gently pet the ${ridingAnimal}. She seems to enjoy it.`);
    audio.playPetSound();
  }
}

export function handlePoodleLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaLean(stateRef, setGameState, audio, speak);
    } else {
      handleAbigayLean(stateRef, setGameState, audio, speak);
    }
  } else {
    speak(`Leaning on the ${ridingAnimal} is not supported to preserve her unique posture.`);
  }
}

export function handlePoodleCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaCollar(stateRef, setGameState, audio, speak);
    } else {
      handleAbigayCollar(stateRef, setGameState, audio, speak);
    }
  } else {
    speak(`The ${ridingAnimal} does not wear a collar, in strict accordance with the guidelines.`);
  }
}
