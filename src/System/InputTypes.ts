import { GameState } from '../Logic/GameLogic';

export type { GameState };

import { ScreenReader } from './Screen_Reader/ScreenReader';
import { AudioManager } from './Audio/AudioManager';
import { ActionDispatcher } from './State/ActionDispatcher';
import { GeminiService } from './AI/GeminiService';
import { AutomationManager } from './Automation/AutomationManager';
import { DiagnosticManager } from './Diagnostics/DiagnosticManager';

export interface InputContext {
  gameState: GameState;
  keysPressed: Set<string>;
  time: number;
  lastMoveTime: number;
  lastRotateTime: number;
  lastJoystickRotationTime: number;
  lastAnnouncedJoystickAngle: number;
  audio: any;
  systems: {
    screenReader: typeof ScreenReader;
    audio: typeof AudioManager;
    state: typeof ActionDispatcher;
    ai: typeof GeminiService;
    automation: typeof AutomationManager;
    diagnostics: typeof DiagnosticManager;
  };
  speak: (text: string, lang: string) => void;
  announceToScreenReader: (text: string) => void;
  moveForward: (isTappedOverride?: boolean, strafeDir?: 'Left' | 'Right', moveAngleOverride?: number, isReverseMode?: boolean) => void;
  moveReverse: () => void;
  rotate: (dir: number) => void;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export type InputHandlerResult = {
  lastMoveTime?: number;
  lastRotateTime?: number;
  lastJoystickRotationTime?: number;
  lastAnnouncedJoystickAngle?: number;
  lastReactUpdateTime?: number;
};
