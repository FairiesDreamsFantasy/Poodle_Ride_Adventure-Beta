import type { Direction, SynthMode } from '../../../../types';
import { Opponent } from '../../Engine/Opponents';
import { GameStatistics } from '../../Statistics/StatisticsLogic';
import { Inventory } from '../../Inventory/InventoryLogic';
import { WeatherState } from '../../World/Weather/WeatherLogic';
import { Area } from './Areas';
import { MovementMode } from './Movement';

export interface GameState {
  isPlaying: boolean;
  isGameOver: boolean;
  gridX: number;
  gridY: number;
  direction: Direction;
  screenReaderText: string;
  hasAnnouncedWelcome: boolean;
  isJumping: boolean;
  jumpY: number;
  area: Area;
  doorwayStep: number;
  isRampStep: boolean;
  isDescending: boolean;
  isCSTEnabled: boolean;
  isBetaEnabled: boolean;
  showSunRays: boolean;
  ttsEngine: 'native' | 'gemini';
  isTTSEnabled: boolean;
  isLeaning: boolean;
  isGraspingCollar: boolean;
  isAutomated: boolean;
  isRunningJump: boolean;
  isInputLearnActive: boolean;
  opponents: Opponent[];
  statistics: GameStatistics;
  inventory: Inventory;
  weather: WeatherState;
  isSpanked: boolean;
  moonPhase: number;
  lastGoatSoundTime: number;
  lightingMode: 'Day' | 'Evening' | 'Night';
  choices: string[] | null;
  level: 'Floor' | 'Sky' | 'Cellar' | 'Mezzanine';
  automationStep: number;
  synthMode: SynthMode;
  rampStepCount: number;
  isClassicMode: boolean;
  pixelRatio: number; // 1 = full res, 0.5 = half res, etc.
  isPositioningEnabled: boolean;
  showMeasurements: boolean;
  useCoordinates: boolean;
  isVisualDescriptionEnabled: boolean;
  // Elevator State
  isElevatorDoorOpen: boolean;
  elevatorCurrentFloor: 'Cellar' | 'Floor' | 'Mezzanine' | 'Level1' | 'Level2'; // Floor mapping
  // Continuous movement properties
  speed: number;
  rotation: number; // in degrees
  // New Settings
  isMuted: boolean;
  notifications: {
    bark: boolean;
    cluck: boolean;
    jump: boolean;
    jumpForward: boolean;
    truncateTurning: boolean;
    announceDirection: boolean;
    visualDescription: boolean;
  };
  visualPrefs: 'Auto' | '2D' | 'Simulated3D' | '3D' | 'Hybrid' | '3DPlus' | 'Super3D' | 'Active3D';
  // Look around state
  isLookingAround: boolean;
  lookRotation: number; // offset in degrees
  isStrafingEnabled: boolean;
  targetSpeed: number;
  keyboardLayout: 'Cedella' | 'Standard' | 'Arden Denis';
  // Adventure Path Update State
  score: number;
  timeElapsed: number; // in seconds
  obstaclesJumped: number;
  isTurningDisabled: boolean;
  rampBeepCount: number;
  isAdventurePathActive: boolean;
  obstacles: any[];
  isStarted: boolean;
  viewMode: 'Rider' | 'POV';
  isLevelComplete: boolean;
  hasNextLevel: boolean;
  hasAnnouncedWindChimes: boolean;
  hasAnnouncedSouthwestRectangle: boolean;
  hasAnnouncedSouthwestStairwayEntry: boolean;
  hasAnnouncedSkyRampUsed: boolean;
  hasAnnouncedCellarRampUsed: boolean;
  hasAnnouncedLobbyRampRide: boolean;
  hasAnnouncedMeditationRampLanding: boolean;
  hasAnnouncedMeditationSkyLanding: boolean;
  hasAnnouncedSkyRampLanding: boolean;
  hasAnnouncedSkyRampAscent: boolean;
  hasAnnouncedSkyRampDescent: boolean;
  hasAnnouncedCellarRampLanding: boolean;
  hasAnnouncedPerimeterWalkway: boolean;
  hasAnnouncedDishWasherRoom: boolean;
  hasAnnouncedStreetSounds: boolean;
  hasAnnouncedElevatedPathEntry: boolean;
  hasAnnouncedElevatedPathHalf1: boolean;
  hasAnnouncedElevatedPathHalf2: boolean;
  hasAnnouncedSoutheastCoastWarpRoom: boolean;
  isMiniatureMode: boolean;
  movementMode: MovementMode;
  riderIdentity: 'Fairy-Rider' | 'Philip';
  ridingAnimal: string;
  poodleBarkType: 'Generic' | 'BOW';
  // Poodle Selection Menu State
  isPoodleSelectionOpen: boolean;
  selectedPoodleIndex: number;
  poodleMenuMode: 'Selection' | 'Action';
  selectedPoodleActionIndex: number; // 0: Ride Now, 1: About, 2: Bark Type, 3: Go Back
  // Inventory Menu State
  isInventoryOpen: boolean;
  inventoryTab: 'Items' | 'Heart' | 'Map' | 'Exit';
  selectedInventoryIndex: number;
  inventoryMenuMode: 'Selection' | 'Action';
  selectedActionIndex: number; // 0: Use, 1: Check, 2: Combine, 3: Equip
  heartMeter: number; // Number of hearts
  secretsFound: string[]; // List of secret IDs found
  isLeverDown: boolean;
  rainbowCoins: number;
  isSimulatedGardenDoorOpen: boolean;
  accumulatedDistance: number;
  // Wallet Sub-menu
  isWalletOpen: boolean;
  selectedWalletIndex: number;
  inventoryFocus: 'Tabs' | 'Content';
  selectedHeartDetailIndex: number;
  selectedMapDetailIndex: number;
  showDiagnostics: boolean;
  // User settings from Settings screen
  geminiApiKey: string;
  aiStrength: 'Ultra-Low' | 'Super Low' | 'Very Low' | 'Low' | 'Slightly Low' | 'Lower Than Normal' | 'Normal' | 'About Higher Than Normal' | 'Slightly High' | 'High' | 'Very High' | 'Super High' | 'Ultra-High';
  ttsVoiceLanguage: string;
  ttsVoiceName: string;
  ttsRate: number;
  ttsPitch: number;
  ttsTimbre: number;
  ttsInflection: number;
  aiVisualsEnabled: boolean;
  aiCharacterTTSEnabled: boolean;
  logTTSUsage: boolean;
  turnMode: 'DPad' | 'Fixed';
  rotationSpeed: number;
  turnTickSounds: boolean;
  virtualJoystickEnabled: boolean;
  playMode: 'Linear' | '3D';
  ridingMode: 'Explore' | 'Choices' | 'Automated';
}
