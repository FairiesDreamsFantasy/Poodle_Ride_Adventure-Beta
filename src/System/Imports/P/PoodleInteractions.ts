import { GameState } from '../../Logic/GameLogic';
import { SoundManager } from '../../Sound/SoundManager';
import { handleAbigayBark, handleAbigayPet, handleAbigayLean, handleAbigayCollar } from './Poodle_Interactions/Abigay_Rose_Kone/AbigayInteractions';
import { handleAnninneAmeliaBark, handleAnninneAmeliaPet, handleAnninneAmeliaLean, handleAnninneAmeliaCollar } from './Poodle_Interactions/Anninne-Amelia_Rose_Julisus/AnninneAmeliaInteractions';
import { handleEmeraldBark, handleEmeraldPet, handleEmeraldLean, handleEmeraldCollar } from './Poodle_Interactions/Emerald_Rose_Kone/EmeraldInteractions';
import { handleGooseBark, handleGoosePet, handleGooseLean, handleGooseCollar } from './Poodle_Interactions/Other_Animals/GooseInteractions';
import { handlePonyBark, handlePonyPet, handlePonyLean, handlePonyCollar } from './Poodle_Interactions/Other_Animals/PonyInteractions';
import { handleOpossumBark, handleOpossumPet, handleOpossumLean, handleOpossumCollar, handleOpossumLove } from './Poodle_Interactions/Other_Animals/OpossumInteractions';
import { handleRabbitBark, handleRabbitPet, handleRabbitLean, handleRabbitCollar } from './Poodle_Interactions/Other_Animals/RabbitInteractions';
import { handleFoxBark, handleFoxPet, handleFoxLean, handleFoxCollar } from './Poodle_Interactions/Other_Animals/FoxInteractions';
import { handleDoriaBark, handleDoriaPet, handleDoriaLean, handleDoriaCollar } from './Poodle_Interactions/Other_Animals/DoriaInteractions';
import { handleChickenBark, handleChickenPet, handleChickenLean, handleChickenCollar } from './Poodle_Interactions/Other_Animals/ChickenInteractions';

/**
 * Poodle Interaction library.
 * Part of the "P" section of the modular Imports library.
 * Now modularized into Abigay and Anninne-Amelia specific handlers.
 * Also delegates non-poodle animals to their specific separate files to keep the structure pristine.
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
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus' || ridingAnimal === 'Abigail' || ridingAnimal === 'Emerald Rose Kone';

  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Emerald Rose Kone') {
      handleEmeraldBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Abigail') {
      // Abigail uses the elegant bark logic too
      handleAbigayBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else {
      handleAbigayBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    }
  } else {
    // Non-poodle animal voice
    if (ridingAnimal === 'White Goose') {
      handleGooseBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'White Rabbit') {
      handleRabbitBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Pink Pony') {
      handlePonyBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'White Fox') {
      handleFoxBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Female Opossum') {
      handleOpossumBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Doria') {
      handleDoriaBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else if (ridingAnimal === 'Camreon') {
      handleChickenBark(stateRef, audio, speak, announce, isCore, count, areaOverride);
    } else {
      const areaToUse = areaOverride || area;
      if (isCore) {
        audio.playPoodleBark(gridX, gridY, 0, areaToUse, ridingAnimal, poodleBarkType);
        
        const animalMsg = `${ridingAnimal} makes a sound.`;
        if (stateRef.current.notifications.bark) {
          announce(animalMsg);
        }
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
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus' || ridingAnimal === 'Abigail' || ridingAnimal === 'Emerald Rose Kone';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'Emerald Rose Kone') {
      handleEmeraldPet(stateRef, audio, speak);
    } else {
      handleAbigayPet(stateRef, audio, speak);
    }
  } else {
    if (ridingAnimal === 'White Goose') {
      handleGoosePet(stateRef, audio, speak);
    } else if (ridingAnimal === 'White Rabbit') {
      handleRabbitPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'Pink Pony') {
      handlePonyPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'White Fox') {
      handleFoxPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'Female Opossum') {
      handleOpossumPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'Doria') {
      handleDoriaPet(stateRef, audio, speak);
    } else if (ridingAnimal === 'Camreon') {
      handleChickenPet(stateRef, audio, speak);
    } else {
      speak(`You gently pet the ${ridingAnimal}. She seems to enjoy it.`);
      audio.playPetSound();
    }
  }
}

export function handlePoodleLean(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal, riderIdentity } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus' || ridingAnimal === 'Abigail' || ridingAnimal === 'Emerald Rose Kone';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Emerald Rose Kone') {
      handleEmeraldLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Abigail') {
      // Abigail does not lower her head. 
      // Philip (if he is the rider) still leans forward.
      const isPhilip = riderIdentity === 'Philip';
      const riderName = isPhilip ? "Philip" : "You";
      
      setGameState(prev => ({ ...prev, isLeaning: !prev.isLeaning }));
      if (!stateRef.current.isLeaning) {
        speak(`${riderName} lean forward toward Abigail's warm head. She maintains her majestic upright posture.`);
      } else {
        speak(`${riderName} sit back up.`);
      }
    } else {
      handleAbigayLean(stateRef, setGameState, audio, speak);
    }
  } else {
    if (ridingAnimal === 'White Goose') {
      handleGooseLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'White Rabbit') {
      handleRabbitLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Pink Pony') {
      handlePonyLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'White Fox') {
      handleFoxLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Female Opossum') {
      handleOpossumLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Doria') {
      handleDoriaLean(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Camreon') {
      handleChickenLean(stateRef, setGameState, audio, speak);
    } else {
      speak(`Leaning on the ${ridingAnimal} is not supported to preserve her unique posture.`);
    }
  }
}

export function handlePoodleCollar(
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  const isPoodle = ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus' || ridingAnimal === 'Abigail' || ridingAnimal === 'Emerald Rose Kone';
  
  if (isPoodle) {
    if (ridingAnimal === 'Anninne-Amelia Rose Julisus') {
      handleAnninneAmeliaCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Emerald Rose Kone') {
      handleEmeraldCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Abigail') {
      // Abigail uses Abigay's collar logic (grasping it)
      handleAbigayCollar(stateRef, setGameState, audio, speak);
    } else {
      handleAbigayCollar(stateRef, setGameState, audio, speak);
    }
  } else {
    if (ridingAnimal === 'White Goose') {
      handleGooseCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'White Rabbit') {
      handleRabbitCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Pink Pony') {
      handlePonyCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'White Fox') {
      handleFoxCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Female Opossum') {
      handleOpossumCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Doria') {
      handleDoriaCollar(stateRef, setGameState, audio, speak);
    } else if (ridingAnimal === 'Camreon') {
      handleChickenCollar(stateRef, setGameState, audio, speak);
    } else {
      speak(`The ${ridingAnimal} does not wear a collar, in strict accordance with the guidelines.`);
    }
  }
}

export function handlePoodleLove(
  stateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  speak: (t: string, l?: string) => void
) {
  const { ridingAnimal } = stateRef.current;
  if (ridingAnimal === 'Female Opossum') {
    handleOpossumLove(stateRef, audio, speak);
  } else {
    speak(`You show love to the ${ridingAnimal}.`);
  }
}
