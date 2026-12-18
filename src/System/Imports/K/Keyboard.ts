import { GameState } from '../../Logic/GameLogic';
import { ArdenDenisLayout } from '../../Logic/Keyboard_Layouts/Arden_Denis';
import { CedellaLayout } from '../../Logic/Keyboard_Layouts/Cedella';

/**
 * Keyboard layout routing logic.
 * Part of the "K" section of the modular Imports library.
 */

export function routeKeyboardEvent(
  e: KeyboardEvent, 
  state: GameState, 
  setGameState: React.Dispatch<React.SetStateAction<GameState>>, 
  audio: any, 
  speak: (t: string, l?: string) => void, 
  announceToScreenReader: (t: string) => void, 
  gameStateRef: React.MutableRefObject<GameState>, 
  handlers: {
    bark: (m?: string, isCore?: boolean, count?: number, area?: string) => void;
    pet: () => void;
    love: () => void;
    lean: () => void;
    collar: () => void;
    jump: () => void;
    setShowGrid: React.Dispatch<React.SetStateAction<boolean>>;
    setSynth: (s: any) => void;
  },
  aTapCount: React.MutableRefObject<number>, 
  aTapTimeout: React.MutableRefObject<any>, 
  aShiftTapCount: React.MutableRefObject<number>, 
  aShiftTapTimeout: React.MutableRefObject<any>, 
  lastKeyTime: React.MutableRefObject<{ [key: string]: number }>
): boolean {
  if (state.keyboardLayout === 'Arden Denis') {
    return ArdenDenisLayout.handleKeyDown(e, state, setGameState, audio, speak, announceToScreenReader, gameStateRef, aTapCount, aTapTimeout, aShiftTapCount, aShiftTapTimeout, lastKeyTime);
  } else if (state.keyboardLayout === 'Cedella') {
    return CedellaLayout.handleKeyDown(e, state, setGameState, audio, speak, announceToScreenReader, gameStateRef, aTapCount, aTapTimeout, aShiftTapCount, aShiftTapTimeout, lastKeyTime);
  }
  return false;
}
