import { GameState } from '../Core/Types';

export interface KeyboardLayout {
  name: string;
  handleKeyDown: (
    e: KeyboardEvent, 
    state: GameState, 
    setGameState: (updater: (prev: GameState) => GameState) => void, 
    audio: any, 
    speak: (msg: string, lang: string) => void, 
    announceToScreenReader: (msg: string) => void,
    gameStateRef: React.MutableRefObject<GameState>,
    aTapCount: React.MutableRefObject<number>,
    aTapTimeout: React.MutableRefObject<NodeJS.Timeout | null>,
    aShiftTapCount: React.MutableRefObject<number>,
    aShiftTapTimeout: React.MutableRefObject<NodeJS.Timeout | null>,
    lastKeyTime: React.MutableRefObject<Record<string, number>>
  ) => boolean; // returns true if handled
}
