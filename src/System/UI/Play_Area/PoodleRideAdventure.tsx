/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: Main Play Area, Input Handling, and State Management for Poodle Ride Adventure.
 */
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rabbit as DogIcon, X } from 'lucide-react';
import { InterstitialAd } from '../../../Components/UI/InterstitialAd';
import { SoundManager } from '../../../System/Sound/SoundManager';
import { 
  GameState, INITIAL_STATE, DIRECTIONS, MOVE_COOLDOWN, getCSTTime, isOutdoorArea,
  GRID_SIZE, AREA_DIMENSIONS, FOYER_DESCRIPTIONS, CELLAR_DESCRIPTIONS, 
  RAMP_X_MAX, RAMP_Y_MAX, RAMP_Y_MIN, SW_RECT_X_MAX, SW_RECT_Y_MAX, FRONT_PORCH_DESCRIPTIONS, BACK_PORCH_DESCRIPTIONS,
  RUGGED_PLAY_FIELD_DESCRIPTIONS, MEDITATION_HALL_DESCRIPTIONS, GARDEN_DESCRIPTIONS,
  getWallDescription,
  Direction, GAME_WIDTH, GAME_HEIGHT, TRUE_BLACK, SynthMode
} from '../../../System/Logic/GameLogic';
import { InGame_AI_System, EnvironmentalContext } from '../../../System/AI/In-Game';
import { getRelativePositionDescription, getAreaPerimeterDescription } from '../../../System/Imports/P/Positions';
import { drawPoodleRiderView } from '../../../Characters/Poodles/Abigay_Rose_Kone';
import { drawAnninneAmeliaRiderView } from '../../../Characters/Poodles/Anninne-Amelia_Rose_Julisus';
import { drawEmeraldRiderView } from '../../../Characters/Poodles/Emerald_Rose_Kone';
import { drawAbigailPixelated, drawAbigailPOV } from '../../../Characters/Poodles/Abigail_Marigold_Kenatta';
import { drawPhilipLegs, drawPhilipHands, drawPhilipPOV } from '../../../Characters/Riders';
import { drawAnimalRiderView } from '../../../Characters/AnimalRenderer';
import { PoodleSelectionMenu } from '../../../System/UI/PoodleSelection/PoodleSelectionMenu';
import { drawPoodle3D } from '../../../Characters/Poodles/Abigay_Rose_Kone/3-D/Poodle3DRenderer';
import { drawPoodlePOV } from '../../../Characters/Riders/Fairy-Rider/Animations/RiderRenderer';
import { checkCollision } from '../../../System/Logic/Engine/C/Collision';
import { checkAnnouncementFlags } from '../../../System/Algorithms/Flags/AnnouncementFlags';
import ScreenReaderComponent, { ScreenReaderProps } from '../../../components/ScreenReader';
import { drawEnvironment, drawWindowViews } from '../../../Levels/Level_0/Rasta-Manor/Environment';
import FloorFoyerGrid from '../../../Components/FloorFoyerGrid';
import { detectHardwareProfile, applyLegacyConstraints } from '../../../System/HardwareOptimization';
import { drawWorldObjects } from '../../../System/Logic/Engine/W/WorldRenderer';
import { calculateMovement } from '../../../System/Logic/Engine/M/Movement';
import { routeKeyboardEvent } from '../../../System/Imports/K/Keyboard';
import { TopMenuBar } from '../../../Components/TopMenuBar';
import { getFootage } from '../../../System/Visuals/Physics/Measurements';
import { FOYER_OBSTACLES, GARDEN_OBSTACLES, Obstacle as LegacyObstacle } from '../../../System/Logic/Engine/O/Obstacles';
import { ADVENTURE_COURSE, checkCourseTransition, CourseArea } from '../../../Environment/CourseManager';
import { generateObstacles, checkObstacleCollision, getObstacleBeepInterval, Obstacle } from '../../../System/Building_Blocks/Obstacles/ObstacleManager';
import { calculateObstaclePoints, updateScore } from '../../../State/ScoreManager';
import { INITIAL_LEVEL_MEMORY, saveLevelProgress, LevelMemory } from '../../../State/LevelState';
import { KeyboardCommandsModal } from '../../../System/UI/KeyboardCommandsModal';
import { BitMode } from '../../../types';
import { InventoryMenu } from '../../../System/UI/Inventory/InventoryMenu';

import { PoodleLandingPage } from '../../../LandingPage';
import { RiderSelection } from '../Rider_Selection';
import { ThanksForPlaying } from './ThanksForPlaying';
import { SettingsScreen } from '../../../Components/Settings/SettingsScreen';

// Modular Imports
import { getWelcomeMessage } from '../../../System/Imports/W/Welcome';
import { RIDEABLE_ANIMALS } from '../../../System/Logic/Core/Types/Animals';
import { draw2DView } from '../../../System/Imports/D/Drawing';
import { getInputLearnDescription, getWallInteractionDescription } from '../../../System/Imports/I/InputDescriptions';
import { getSystemStatusDescription } from '../../../System/Imports/S/SystemStatus';
import { triggerAmbientSounds } from '../../../System/Imports/A/Ambient';
import { handleGoatSchedule } from '../../../System/Imports/G/Goat';
import { handleShiftMultiTap, handleRegularMultiTap } from '../../../System/Imports/M/MultiTap';
import { handlePoodleBark, handlePoodlePet, handlePoodleLean, handlePoodleCollar } from '../../../System/Imports/P/PoodleInteractions';

import { MultipleChoiceOverlay } from './Components/MultipleChoiceOverlay';
import { GameFooter } from './Components/GameFooter';
import { handleMovementInput } from '../../../System/InputHandler';
import { InputContext } from '../../../System/InputTypes';
import { ScreenReader } from '../../../System/Screen_Reader/ScreenReader';
import { AudioManager } from '../../../System/Audio/AudioManager';
import { ActionDispatcher } from '../../../System/State/ActionDispatcher';
import { GeminiService } from '../../../System/AI/GeminiService';
import { AutomationManager } from '../../../System/Automation/AutomationManager';
import { DiagnosticManager } from '../../../System/Diagnostics/DiagnosticManager';

const audio = new SoundManager();

const ScreenReaderManager = React.forwardRef((props, ref) => {
  const [text, setText] = useState('');
  React.useImperativeHandle(ref, () => ({
    announce: (newText: string) => setText(newText)
  }));
  return <ScreenReaderComponent message={text} />;
});

interface PoodleRideProps {
  isEmbedded?: boolean;
  onBack?: () => void;
}

export default function PoodleRideAdventure({ isEmbedded = false, onBack }: PoodleRideProps) {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [showLanding, setShowLanding] = useState(true);
  const [showRiderSelection, setShowRiderSelection] = useState(false);
  const [riderSelectViewMode, setRiderSelectViewMode] = useState<'Rider' | 'POV'>('Rider');
  const [showGrid, setShowGrid] = useState(false);
  const [selectedBitMode, setSelectedBitMode] = useState<BitMode>('64-bit');
  const [isKeyboardModalOpen, setIsKeyboardModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const screenReaderRef = useRef<{ announce: (text: string) => void }>(null);

  const isMuted = gameState.isMuted;
  const setIsMuted = (muted: boolean) => {
    setGameState(prev => ({ ...prev, isMuted: muted }));
    audio.setMuted(muted);
  };
  const [showAd, setShowAd] = useState(false);
  const [selectedSynth, setSelectedSynth] = useState<SynthMode>('Classic');
  const [pendingState, setPendingState] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const movementRequestRef = useRef<number>(0);
  const renderRequestRef = useRef<number>(0);
  const ambientIntervalRef = useRef<any>(null);
  const keysPressed = useRef<Set<string>>(new Set());
  const barkIntervalRef = useRef<any>(null);
  const lastMoveTime = useRef<number>(0);
  const lastRotateTime = useRef<number>(0);
  const lastSoundTimeRef = useRef<number>(0);
  const lastFrameTime = useRef<number>(0);
  const lastReactUpdateTime = useRef<number>(0);
  const lastAnnouncedJoystickAngle = useRef<number | null>(null);
  const lastJoystickRotationTime = useRef<number>(0);
  const lastRenderTime = useRef<number>(0);
  const hardwareProfile = useRef(detectHardwareProfile());
  const lastKeyTime = useRef<{ [key: string]: number }>({});
  const aTapCount = useRef<number>(0);
  const aTapTimeout = useRef<any>(null);
  const aShiftTapCount = useRef<number>(0);
  const aShiftTapTimeout = useRef<any>(null);

  const gameStateRef = useRef<GameState>(gameState);
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const announceToScreenReader = useCallback((text: string) => {
    if (gameStateRef.current.isTTSEnabled) {
      screenReaderRef.current?.announce(text);
    }
  }, []);

  const speak = useCallback((text: string, lang: any = 'EN_US') => {
    if (gameStateRef.current.isTTSEnabled) {
      audio.speak(text, lang);
    }
  }, []);

  useEffect(() => {
    audio.setTTSConfig({
      ttsVoiceLanguage: gameState.ttsVoiceLanguage,
      ttsVoiceName: gameState.ttsVoiceName,
      ttsRate: gameState.ttsRate,
      ttsPitch: gameState.ttsPitch,
      ttsTimbre: gameState.ttsTimbre,
      ttsInflection: gameState.ttsInflection,
    });
  }, [
    gameState.ttsVoiceLanguage, 
    gameState.ttsVoiceName, 
    gameState.ttsRate, 
    gameState.ttsPitch, 
    gameState.ttsTimbre, 
    gameState.ttsInflection
  ]);


  const handleSetSynth = (synth: SynthMode) => {
    setSelectedSynth(synth);
    setGameState(prev => ({ ...prev, synthMode: synth }));
    audio.setSynthMode(synth);
    const msg = `Synthesizer set to ${synth}.`;
    speak(msg, 'EN_US');
    announceToScreenReader(msg);
  };

  const startGame = (isPositioning: boolean = false, viewMode: 'Rider' | 'POV' = 'Rider', riderIdentity: 'Fairy-Rider' | 'Philip' = 'Fairy-Rider') => {
    audio.init();
    const foyerDims = AREA_DIMENSIONS['Foyer'];
    const initialObstacles = generateObstacles('Foyer', foyerDims.height);
    const initialAnimal = riderIdentity === 'Philip' ? 'Abigail' : INITIAL_STATE.ridingAnimal;
    const animalObj = RIDEABLE_ANIMALS.find(a => a.name === initialAnimal) || RIDEABLE_ANIMALS[0];

    setGameState({
      ...INITIAL_STATE,
      isPlaying: true,
      isGameOver: false,
      isPositioningEnabled: isPositioning,
      gridX: foyerDims.width / 2,
      gridY: foyerDims.height,
      direction: 'South',
      hasAnnouncedWelcome: true,
      obstacles: initialObstacles,
      isStarted: true,
      viewMode,
      riderIdentity,
      ridingAnimal: initialAnimal
    });
    setShowLanding(false);
    
    const welcomeMsg = getWelcomeMessage(riderIdentity, animalObj);
    speak(welcomeMsg, 'EN_US');
    announceToScreenReader(welcomeMsg);
    audio.playPoodleBark();
  };

  // Obstacle beep logic
  useEffect(() => {
    if (gameState.isPlaying && !isMuted) {
      const interval = setInterval(() => {
        const state = gameStateRef.current;
        const beepInterval = getObstacleBeepInterval(state, state.obstacles);
        if (beepInterval) {
          audio.playAscendingBeep(1); // Play a beep to indicate proximity
        }
      }, 500); // Check every 500ms
      return () => clearInterval(interval);
    }
  }, [gameState.isPlaying, isMuted]);

  // Ambient sound mixing
  useEffect(() => {
    if (gameState.isPlaying && !isMuted) {
      ambientIntervalRef.current = setInterval(() => {
        triggerAmbientSounds(gameStateRef.current, audio);
      }, 3000);
    } else {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    }
    return () => {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    };
  }, [gameState.isPlaying, isMuted]);

  // Music management
  useEffect(() => {
    if (gameState.isPlaying && !isMuted) {
      if (gameState.area === 'Soca_Path') {
        audio.startSocaMusic();
      } else {
        audio.stopSocaMusic();
      }
    } else {
      audio.stopSocaMusic();
    }
    return () => audio.stopSocaMusic();
  }, [gameState.isPlaying, gameState.area, isMuted]);

  // --- POODLE CORE FEATURES (Moved to modular library) ---
  const bark = useCallback((msg?: string, isCore?: boolean, count?: number, area?: string) => {
    DiagnosticManager.logInteraction('Bark', msg);
    return handlePoodleBark(gameStateRef, audio, speak, announceToScreenReader, msg, isCore, count, area);
  },
  [speak, announceToScreenReader]);
  
  const pet = useCallback(() => {
    DiagnosticManager.logInteraction('Pet');
    return handlePoodlePet(gameStateRef, audio, speak);
  }, [speak]);

  const love = useCallback(() => {
    DiagnosticManager.logInteraction('Love');
    import('../../Imports/P/PoodleInteractions').then(({ handlePoodleLove }) => {
      handlePoodleLove(gameStateRef, audio, speak);
    });
  }, [speak]);
  
  const lean = useCallback(() => {
    DiagnosticManager.logInteraction('Lean');
    return handlePoodleLean(gameStateRef, setGameState, audio, speak);
  }, [speak]);
  
  const collar = useCallback(() => {
    DiagnosticManager.logInteraction('Collar');
    return handlePoodleCollar(gameStateRef, setGameState, audio, speak);
  }, [speak]);

  const moveForward = useCallback((isTappedOverride?: boolean, strafeDir?: 'Left' | 'Right', moveAngleOverride?: number, isReverseMode?: boolean) => {
    const state = gameStateRef.current;
    if (state.isJumping || !state.isPlaying) return;

    DiagnosticManager.logInteraction('Movement', isReverseMode ? 'Reverse' : 'Forward');

    const announceEnv = (msg: string) => {
      let finalMsg = msg;
      if (isReverseMode) {
        finalMsg = finalMsg.replace(/reached/g, "backed up to");
        finalMsg = finalMsg.replace(/entered/g, "backed up into");
        // Update phrases like "to the North" to "behind you to the North"
        finalMsg = finalMsg.replace(/to the (North|South|East|West)/g, "behind you to the $1");
      }
      speak(finalMsg, 'EN_US');
    }

    const isShift = keysPressed.current.has('ShiftLeft') || keysPressed.current.has('ShiftRight');
    const isTapped = isTappedOverride ?? false; // Scooting no longer triggered by ArrowUp tap

    // Sound logic
    if (state.movementMode === 'Walk') {
      audio.playPoodleWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Slow Walk') {
      audio.playPoodleSlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Very Slow Walk') {
      audio.playPoodleVerySlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Trot') {
      audio.playPoodleTrot(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Canter') {
      audio.playPoodleCanter(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (isShift || state.movementMode === 'Gallop') {
      audio.playPoodleGallop(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (isTapped) {
      audio.playPoodleScoot(state.area, 0, 0, 0, state.ridingAnimal);
    } else {
      audio.playPoodleGallop(state.area, 0, 0, 0, state.ridingAnimal);
      
      // Beta Channel: Chimes heard when galloping
      if (state.isPositioningEnabled && state.area === 'Garden' && state.gridY < 100) {
        audio.playAmbientChimes(0, 0, 1);
      }
    }
    
    let { gridX, gridY, direction, area, doorwayStep, level } = state;
    let nextX = gridX;
    let nextY = gridY;
    
    const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
    let stepSize = 4;
    if (isPony) {
      switch (state.movementMode) {
        case 'Very Slow Walk': stepSize = 1.25; break;
        case 'Slow Walk': stepSize = 2.5; break;
        case 'Walk': stepSize = 5.0; break;
        case 'Trot': stepSize = 10.0; break;
        case 'Canter': stepSize = 15.0; break;
        case 'Gallop': stepSize = 20.0; break;
        default: stepSize = 5.0; break;
      }
    } else {
      switch (state.movementMode) {
        case 'Very Slow Walk': stepSize = 1; break;
        case 'Slow Walk': stepSize = 2; break;
        case 'Walk': stepSize = 4; break;
        case 'Trot': stepSize = 8; break;
        case 'Canter': stepSize = 12; break;
        case 'Gallop': stepSize = 16; break;
        default: stepSize = 4; break;
      }
    }

    if (isShift) stepSize *= 1.5;
    else if (isTapped) stepSize = 1; // Scoot speed
    
    const finalStepSize = state.isRunningJump ? stepSize * 2 : stepSize;

    let moveDirection = direction;
    if (moveAngleOverride !== undefined) {
      const norm = ((moveAngleOverride % 360) + 360) % 360;
      if (norm >= 337.5 || norm < 22.5) moveDirection = 'North';
      else if (norm >= 22.5 && norm < 67.5) moveDirection = 'Northeast';
      else if (norm >= 67.5 && norm < 112.5) moveDirection = 'East';
      else if (norm >= 112.5 && norm < 157.5) moveDirection = 'Southeast';
      else if (norm >= 157.5 && norm < 202.5) moveDirection = 'South';
      else if (norm >= 202.5 && norm < 247.5) moveDirection = 'Southwest';
      else if (norm >= 247.5 && norm < 292.5) moveDirection = 'West';
      else if (norm >= 292.5 && norm < 337.5) moveDirection = 'Northwest';
    } else if (strafeDir) {
      const idx = DIRECTIONS.indexOf(direction);
      moveDirection = strafeDir === 'Right' ? DIRECTIONS[(idx + 2) % 8] : DIRECTIONS[(idx + 6) % 8];
    }

    if (state.isPositioningEnabled || moveAngleOverride !== undefined) {
      const travelRotation = moveAngleOverride !== undefined ? moveAngleOverride : state.rotation;
      const angleRad = travelRotation * Math.PI / 180;
      nextX += finalStepSize * Math.sin(angleRad);
      nextY += finalStepSize * Math.cos(angleRad);
    } else {
      switch (moveDirection) {
        case 'North': nextY += finalStepSize; break;
        case 'South': nextY -= finalStepSize; break;
        case 'East': nextX += finalStepSize; break;
        case 'West': nextX -= finalStepSize; break;
        case 'Northeast': 
          nextX += finalStepSize * 0.707; 
          nextY += finalStepSize * 0.707; 
          break;
        case 'Southeast':
          nextX += finalStepSize * 0.707;
          nextY -= finalStepSize * 0.707;
          break;
        case 'Southwest':
          nextX -= finalStepSize * 0.707;
          nextY -= finalStepSize * 0.707;
          break;
        case 'Northwest':
          nextX -= finalStepSize * 0.707;
          nextY += finalStepSize * 0.707;
          break;
      }
    }

    const collision = checkCollision(
      gridX, gridY, nextX, nextY, level, area, moveDirection, doorwayStep, state
    );

    // Elevator Logic: Directional Movement
    const isInsideElevator = (area === 'LobbyStairwayAndRamps' || area === 'SouthwestMezzanineStairwayAndRamps' || area === 'RastaManor2ndFloor' || area === 'Cellar') &&
                             gridX >= 980 && gridX <= 1000 && gridY >= 980 && gridY <= 1000;
    
    if (isInsideElevator && !state.isJumping) {
      if (moveDirection === 'North' || moveDirection === 'South') {
        const floors: any[] = ['Cellar', 'Floor', 'Mezzanine', 'Level1', 'Level2'];
        const currentIndex = floors.indexOf(state.elevatorCurrentFloor);
        let nextIndex = currentIndex;
        
        if (moveDirection === 'North' && currentIndex < floors.length - 1) {
          nextIndex++;
        } else if (moveDirection === 'South' && currentIndex > 0) {
          nextIndex--;
        }

        if (nextIndex !== currentIndex) {
          const nextFloor = floors[nextIndex];
          audio.playElevatorMovement(1.5);
          setTimeout(() => {
            audio.playElevatorFloorBeep(gridX, gridY);
            const floorName = nextFloor === 'Floor' ? '1st Floor' : nextFloor === 'Level1' ? 'Upper Level 1' : nextFloor === 'Level2' ? 'Upper Level 2' : nextFloor;
            speak(`${floorName}`, 'EN_US');
            announceToScreenReader(`${floorName}`);
            setGameState(prev => ({ 
              ...prev, 
              elevatorCurrentFloor: nextFloor,
              level: (nextFloor === 'Level1' || nextFloor === 'Level2') ? nextFloor : (nextFloor === 'Floor' ? 'Floor' : nextFloor),
              area: nextFloor === 'Cellar' ? 'Cellar' : (nextFloor === 'Floor' ? 'LobbyStairwayAndRamps' : (nextFloor === 'Mezzanine' ? 'SouthwestMezzanineStairwayAndRamps' : prev.area))
            }));
          }, 1500);
          return; // Stop poodle movement, only move elevator
        }
      }
    }

    // Handle Bark from Collision Logic
    if (collision.shouldBark) {
      const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
      if (!isPony) {
        bark(collision.barkMsg, true, collision.barkCount, collision.barkArea);
      }
    }

    // Obstacle Collision Check at the target location
    const obstacleResult = checkObstacleCollision({ ...state, gridX: nextX, gridY: nextY }, state.obstacles);
    if (obstacleResult.collision && obstacleResult.obstacle) {
      if (!state.isJumping) {
        audio.playBushHit();
        speak(`You hit a ${obstacleResult.obstacle.type}! You need to jump over it.`, 'EN_US');
        DiagnosticManager.logCollision(nextX, nextY, state.area, `Obstacle: ${obstacleResult.obstacle.type}`);
        return; // Stop movement and prevent transition
      } else {
        audio.playPointEarned();
        setGameState(prev => ({
          ...prev,
          score: prev.score + 10,
          obstaclesJumped: prev.obstaclesJumped + 1,
          obstacles: prev.obstacles.map(o => o.id === obstacleResult.obstacle!.id ? { ...o, isJumped: true } : o)
        }));
        speak(`You jumped over a ${obstacleResult.obstacle.type}! +10 points.`, 'EN_US');
        DiagnosticManager.logInteraction('Obstacle Jumped', obstacleResult.obstacle.type);
      }
    }

    // Handle ramp sounds
    if (collision.isRampStep) {
      if (state.area === 'Soca_Path') {
        // Soca Path: Rising and falling pitch based on slope
        // No 5-beep sequence, no bark
        const slope = Math.cos(collision.nextY / 800);
        // Map slope (-1 to 1) to frequency (440 to 880)
        const freq = 660 + slope * 220;
        audio.playCustomBeep(freq);
      } else {
        const nextStepCount = state.rampStepCount + 1;
        const beepStep = (nextStepCount % 5) || 5;
        audio.playRampBeep(beepStep, (collision as any).isDescending);
        
        if (nextStepCount % 5 === 0) {
          bark("The Poodle Barks Elegantly (5-beep indicator)");
        }
        setGameState(prev => ({ ...prev, rampStepCount: nextStepCount }));
      }
    } else if (collision.nextLevel !== level) {
      // Level changed (reached top or bottom of ramp)
      setGameState(prev => ({ ...prev, rampStepCount: 0 }));
    }

    // Handle transitions and finish line
    const nextState = checkCourseTransition(state);
    if (nextState.isGameOver) {
      speak("FINISH LINE! Thanks for playing!", 'EN_US');
      setGameState(nextState);
      return;
    }

    if (nextState.area !== state.area || collision.isLevelComplete) {
      const nextArea = collision.isLevelComplete ? 'Soca_Path' : nextState.area;
      const nextDims = AREA_DIMENSIONS[nextArea as any] || AREA_DIMENSIONS['Soca_Path'];
      const nextObstacles = generateObstacles(nextArea as any, nextDims.height);
      
      const updatedState = {
        ...nextState,
        gridX: collision.nextX,
        gridY: collision.nextY,
        area: nextArea as any,
        obstacles: nextObstacles,
        isLevelComplete: collision.isLevelComplete || false,
        direction: isReverseMode ? state.direction : (collision.nextDirection || nextState.direction)
      };
      
      const areaDesc = getWallDescription(state.direction, nextArea as any, Math.floor(updatedState.gridX), Math.floor(updatedState.gridY), updatedState.level);
      speak(areaDesc, 'EN_US');
      announceToScreenReader(areaDesc);
      
      setPendingState(updatedState);
      setShowAd(true);
      return;
    }

    if (collision.isBlocked) {
      DiagnosticManager.logCollision(collision.nextX, collision.nextY, area, collision.wallDesc);
      if (collision.wallDesc) {
        speak(collision.wallDesc, 'EN_US');
        announceToScreenReader(collision.wallDesc);
      }
      return;
    }


    // Spatial audio cues
    const nextDims = AREA_DIMENSIONS[collision.nextArea] || { width: GRID_SIZE, height: GRID_SIZE };
    let announcementUpdates: Partial<GameState> = checkAnnouncementFlags(state, collision.nextArea, collision.nextX, collision.nextY);

    // Handle Area Announcements (Consolidated)
    const handleEnvironmentAnnouncements = (updates: Partial<GameState>) => {
      if (updates.hasAnnouncedSouthwestRectangle) announceEnv(FOYER_DESCRIPTIONS.SOUTHWEST_RECTANGLE);
      if (updates.hasAnnouncedSkyRampAscent) announceEnv("You are starting your ascent up the Sky Ramp towards the Mezzanine.");
      if (updates.hasAnnouncedSkyRampDescent) announceEnv("You are starting your descent down the Sky Ramp towards the floor foyer.");
      if (updates.hasAnnouncedSouthwestStairwayEntry) announceEnv("You have entered the Southwest Stairway and Ramp area of the Lobby.");
      if (updates.hasAnnouncedPerimeterWalkway) announceEnv("You have reached the Perimeter Walkway of the Foyer Mezzanine.");
      if (updates.hasAnnouncedDishWasherRoom) announceEnv("You have entered the Boiler and Dish Washer Area.");
      if (updates.hasAnnouncedWindChimes && moveDirection === 'North' && collision.nextY > Math.floor(nextDims.height * 0.8)) {
        announceEnv("The wind chimes from the garden are hanging here, tinkling softly in the breeze.");
      }
    };

    if (collision.nextArea === 'Garden') {
      if (moveDirection === 'West' && collision.nextX < Math.floor(nextDims.width * 0.2)) audio.playWindInBushes(-1, 0, 0);
      if (moveDirection === 'East' && collision.nextX > Math.floor(nextDims.width * 0.8)) {
        const hour = getCSTTime().getHours();
        if (hour >= 17 || hour < 7) audio.playGoatMunch(1, 0, 0);
      }
      if (moveDirection === 'South' && collision.nextY < Math.floor(nextDims.height * 0.2)) {
        const hour = getCSTTime().getHours();
        if ((hour >= 18 || hour < 6) && Math.random() < 0.05) audio.playSubwayPass(0, 0, 1);
      }
    } else if (collision.nextArea === 'Foyer') {
      if (announcementUpdates.hasAnnouncedStreetSounds && moveDirection === 'North') announceEnv("The street sounds grow louder to the North.");
    } else if (collision.nextArea === 'MeditationHall') {
      if (collision.nextY === Math.floor(nextDims.height * 0.2) && moveDirection === 'South') {
        if (announcementUpdates.hasAnnouncedWindChimes) {
          announceEnv("The wind chimes from the garden are clearer now.");
        }
      }
    }

    handleEnvironmentAnnouncements(announcementUpdates);

    const movementMsg = isReverseMode ? "Backing up." : "Moving forward.";

    if (collision.msg && collision.msg !== "Moving forward.") {
      announceEnv(collision.msg);
    }

    // Elevated Path Barks
    if (collision.nextArea === 'ElevatedPath') {
      const pathLength = AREA_DIMENSIONS.ElevatedPath.height;
      const progress = collision.nextY / pathLength;

      if (announcementUpdates.hasAnnouncedElevatedPathEntry) {
        bark("The Poodle Barks Elegantly (Entry)", true, 3);
      } else if (progress > 0.4 && progress < 0.5 && announcementUpdates.hasAnnouncedElevatedPathHalf1) {
        bark("The Poodle Barks Elegantly (Halfway Approach)", true, 4);
      } else if (progress > 0.5 && progress < 0.6 && announcementUpdates.hasAnnouncedElevatedPathHalf2) {
        bark("The Poodle Barks Elegantly (Halfway Passed)", true, 4);
      }
    }

    if (state.notifications.announceDirection && !collision.isRampStep && collision.nextDoorwayStep === 0) {
      announceToScreenReader(collision.msg || movementMsg);
    }

    DiagnosticManager.logMovement(collision.nextX, collision.nextY, collision.nextArea, finalStepSize);

    setGameState(prev => {
      const nextArea = collision.nextArea as any;
      const isMiniature = nextArea === 'Sidewalk' || nextArea === 'Street' || nextArea.startsWith('Mini');
      return {
        ...prev,
        ...announcementUpdates,
        gridX: collision.nextX,
        gridY: collision.nextY,
        area: nextArea,
        direction: isReverseMode ? prev.direction : (collision.nextDirection || prev.direction),
        level: collision.nextLevel as any,
        doorwayStep: collision.nextDoorwayStep,
        isMiniatureMode: isMiniature,
        isLevelComplete: collision.isLevelComplete || false
      };
    });
  }, [speak, announceToScreenReader, checkCollision, bark]);

  const moveReverse = useCallback(() => {
    const state = gameStateRef.current;
    if (state.isJumping || !state.isPlaying) return;

    if (state.movementMode === 'Walk') {
      audio.playPoodleWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Slow Walk') {
      audio.playPoodleSlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else if (state.movementMode === 'Very Slow Walk') {
      audio.playPoodleVerySlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
    } else {
      audio.playPoodleThump(state.area, 0, 0, 0, state.ridingAnimal);
    }
    let { gridX, gridY, direction, area, doorwayStep, level } = state;
    let nextX = gridX;
    let nextY = gridY;
    
    let reverseStep = 4;
    switch (state.movementMode) {
      case 'Very Slow Walk': reverseStep = 1; break;
      case 'Slow Walk': reverseStep = 2; break;
      case 'Walk': reverseStep = 4; break;
      case 'Trot': reverseStep = 6; break;
      case 'Canter': reverseStep = 8; break;
      case 'Gallop': reverseStep = 10; break;
      default: reverseStep = 4; break;
    }

    const REVERSE_DIRECTIONS: { [key: string]: string } = {
      'North': 'South',
      'South': 'North',
      'East': 'West',
      'West': 'East',
      'Northeast': 'Southwest',
      'Southwest': 'Northeast',
      'Southeast': 'Northwest',
      'Northwest': 'Southeast'
    };
    const moveDirection = REVERSE_DIRECTIONS[direction];

    switch (direction) {
      case 'North': nextY -= reverseStep; break;
      case 'South': nextY += reverseStep; break;
      case 'East': nextX -= reverseStep; break;
      case 'West': nextX += reverseStep; break;
      case 'Northeast': 
        nextX -= reverseStep * 0.707;
        nextY -= reverseStep * 0.707;
        break;
      case 'Southeast':
        nextX -= reverseStep * 0.707;
        nextY += reverseStep * 0.707;
        break;
      case 'Southwest':
        nextX += reverseStep * 0.707;
        nextY += reverseStep * 0.707;
        break;
      case 'Northwest':
        nextX += reverseStep * 0.707;
        nextY -= reverseStep * 0.707;
        break;
    }

    const collision = checkCollision(
      gridX, gridY, nextX, nextY, level, area, moveDirection as Direction, doorwayStep, state
    );

    // Handle Bark from Collision Logic
    if (collision.shouldBark) {
      const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
      if (!isPony) {
        bark(collision.barkMsg, true, collision.barkCount);
      }
    }

    // Obstacle Collision Check at the target location
    const obstacleResult = checkObstacleCollision({ ...state, gridX: nextX, gridY: nextY }, state.obstacles);
    if (obstacleResult.collision && obstacleResult.obstacle) {
      if (!state.isJumping) {
        audio.playBushHit();
        speak(`You hit a ${obstacleResult.obstacle.type}! You need to jump over it.`, 'EN_US');
    DiagnosticManager.logCollision(nextX, nextY, state.area, `Obstacle: ${obstacleResult.obstacle.type} (Reverse)`);
    return; // Stop movement
      } else {
        audio.playPointEarned();
        setGameState(prev => ({
          ...prev,
          score: prev.score + 10,
          obstaclesJumped: prev.obstaclesJumped + 1,
          obstacles: prev.obstacles.map(o => o.id === obstacleResult.obstacle!.id ? { ...o, isJumped: true } : o)
        }));
        speak(`You jumped over a ${obstacleResult.obstacle.type}! +10 points.`, 'EN_US');
    DiagnosticManager.logInteraction('Obstacle Jumped (Reverse)', obstacleResult.obstacle.type);
      }
    }

    if (collision.nextArea !== area) {
      const nextState = {
        ...state,
        gridX: collision.nextX,
        gridY: collision.nextY,
        area: collision.nextArea as any,
        direction: state.direction,
        level: collision.nextLevel as any,
        doorwayStep: collision.nextDoorwayStep,
        isLevelComplete: collision.isLevelComplete || false
      };
      
      const nextArea = nextState.area;
      const nextDims = AREA_DIMENSIONS[nextArea];
      const nextObstacles = generateObstacles(nextArea, nextDims.height);
      
      setGameState({
        ...nextState,
        obstacles: nextObstacles
      });
      
      const areaDesc = getWallDescription(moveDirection as Direction, nextArea, Math.floor(nextState.gridX), Math.floor(nextState.gridY), nextState.level);
      speak(areaDesc, 'EN_US');
      announceToScreenReader(areaDesc);
      return;
    }

    if (collision.isBlocked) {
    DiagnosticManager.logCollision(collision.nextX, collision.nextY, area, collision.wallDesc);
    if (collision.wallDesc) {
        speak(collision.wallDesc, 'EN_US');
        announceToScreenReader(collision.wallDesc);
      }
      return;
    }

    // Handle Ramp Sounds and State for Reverse
    if (collision.isRampStep) {
      if (state.area === 'Soca_Path') {
        // Soca Path: Rising and falling pitch based on slope
        // No 5-beep sequence, no bark
        const slope = Math.cos(collision.nextY / 800);
        // Map slope (-1 to 1) to frequency (440 to 880)
        const freq = 660 + slope * 220;
        audio.playCustomBeep(freq);
      } else {
        const nextStepCount = state.rampStepCount + 1;
        const beepStep = (nextStepCount % 5) || 5;
        audio.playRampBeep(beepStep, collision.isDescending);
        
        if (nextStepCount % 5 === 0) {
          bark("The Poodle Barks Elegantly (5-beep indicator)");
        }
        setGameState(prev => ({ ...prev, rampStepCount: nextStepCount }));
      }
    } else if (collision.nextLevel !== level) {
      setGameState(prev => ({ ...prev, rampStepCount: 0 }));
    }

    const announceEnv = (msg: string) => {
      let finalMsg = msg;
      finalMsg = finalMsg.replace(/reached/g, "backed up to");
      finalMsg = finalMsg.replace(/entered/g, "backed up into");
      finalMsg = finalMsg.replace(/to the (North|South|East|West)/g, "behind you to the $1");
      speak(finalMsg, 'EN_US');
    }

    // Handle Area Announcements (Consolidated)
    const handleEnvironmentAnnouncements = (updates: Partial<GameState>) => {
      if (updates.hasAnnouncedSouthwestRectangle) announceEnv(FOYER_DESCRIPTIONS.SOUTHWEST_RECTANGLE);
      if (updates.hasAnnouncedSkyRampAscent) announceEnv("You are starting your ascent up the Sky Ramp towards the Mezzanine.");
      if (updates.hasAnnouncedSkyRampDescent) announceEnv("You are starting your descent down the Sky Ramp towards the floor foyer.");
      if (updates.hasAnnouncedSouthwestStairwayEntry) announceEnv("You have entered the Southwest Stairway and Ramp area of the Lobby.");
      if (updates.hasAnnouncedPerimeterWalkway) announceEnv("You have reached the Perimeter Walkway of the Foyer Mezzanine.");
      if (updates.hasAnnouncedDishWasherRoom) announceEnv("You have entered the Boiler and Dish Washer Area.");
      if (updates.hasAnnouncedWindChimes && moveDirection === 'North' && collision.nextY > Math.floor(nextDims.height * 0.8)) {
        announceEnv("The wind chimes from the garden are hanging here, tinkling softly in the breeze.");
      }
    };

    let announcementUpdates: Partial<GameState> = checkAnnouncementFlags(state, collision.nextArea, collision.nextX, collision.nextY);

    handleEnvironmentAnnouncements(announcementUpdates);

    if (collision.msg && collision.msg !== "Moving forward." && collision.msg !== "Backing up.") {
      announceEnv(collision.msg);
      if (collision.msg.includes("jumped over")) {
        setGameState(prev => ({
          ...prev,
          score: prev.score + 10,
          obstaclesJumped: prev.obstaclesJumped + 1,
        }));
      }
    }

    if (state.notifications.announceDirection && !collision.isRampStep && collision.nextDoorwayStep === 0) {
      announceToScreenReader(collision.msg || "Backing up.");
    }

    DiagnosticManager.logMovement(collision.nextX, collision.nextY, collision.nextArea, reverseStep);

    const nextDims = AREA_DIMENSIONS[collision.nextArea] || { width: GRID_SIZE, height: GRID_SIZE };
    if (collision.nextArea === 'Garden') {
      if (moveDirection === 'West' && collision.nextX < Math.floor(nextDims.width * 0.2)) audio.playWindInBushes(-1, 0, 0);
      if (moveDirection === 'East' && collision.nextX > Math.floor(nextDims.width * 0.8)) {
        const hour = getCSTTime().getHours();
        if (hour >= 17 || hour < 7) audio.playGoatMunch(1, 0, 0);
      }
      if (moveDirection === 'North' && collision.nextY > Math.floor(nextDims.height * 0.8)) {
        if (announcementUpdates.hasAnnouncedWindChimes) {
          speak("The wind chimes from the garden are hanging here, tinkling softly in the breeze.", 'EN_US');
        }
      }
      if (moveDirection === 'South' && collision.nextY < Math.floor(nextDims.height * 0.2)) {
        const hour = getCSTTime().getHours();
        if ((hour >= 18 || hour < 6) && Math.random() < 0.05) audio.playSubwayPass(0, 0, 1);
      }
    } else if (collision.nextArea === 'Foyer') {
      if (announcementUpdates.hasAnnouncedStreetSounds && moveDirection === 'North') speak("The street sounds grow louder to the North.", 'EN_US');
    } else if (collision.nextArea === 'MeditationHall') {
      if (collision.nextY === Math.floor(nextDims.height * 0.2) && moveDirection === 'South') {
        if (announcementUpdates.hasAnnouncedWindChimes) {
          speak("The wind chimes from the garden are clearer now.", 'EN_US');
        }
      }
    }

    // Elevated Path Barks for Reverse
    if (collision.nextArea === 'ElevatedPath') {
      const pathLength = AREA_DIMENSIONS.ElevatedPath.height;
      const progress = collision.nextY / pathLength;

      if (announcementUpdates.hasAnnouncedElevatedPathEntry) {
        bark("The Poodle Barks Elegantly (Entry)", true, 3);
      } else if (progress > 0.4 && progress < 0.5 && announcementUpdates.hasAnnouncedElevatedPathHalf1) {
        bark("The Poodle Barks Elegantly (Halfway Approach)", true, 4);
      } else if (progress > 0.5 && progress < 0.6 && announcementUpdates.hasAnnouncedElevatedPathHalf2) {
        bark("The Poodle Barks Elegantly (Halfway Passed)", true, 4);
      }
    }

    setGameState(prev => {
      const nextArea = collision.nextArea as any;
      const isMiniature = nextArea === 'Sidewalk' || nextArea === 'Street' || nextArea.startsWith('Mini');
      return {
        ...prev,
        ...announcementUpdates,
        gridX: collision.nextX,
        gridY: collision.nextY,
        area: nextArea,
        level: collision.nextLevel as any,
        doorwayStep: collision.nextDoorwayStep,
        isMiniatureMode: isMiniature,
        isLevelComplete: collision.isLevelComplete || false
      };
    });
  }, [speak, announceToScreenReader, checkCollision, bark]);

  const rotate = useCallback((delta: number) => {
    if (gameStateRef.current.showDiagnostics) DiagnosticManager.logInteraction('Rotation', delta > 0 ? 'Right' : 'Left');
    const now = Date.now();
    const state = gameStateRef.current;
    
    // Cooldown based on mode
    const cooldown = state.turnMode === 'DPad' ? 50 : 200;
    if (now - lastRotateTime.current < cooldown) return;
    lastRotateTime.current = now;

    // Disable turning on Adventure Path (unless in automated mode)
    const adventureAreas = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench'];
    if (adventureAreas.includes(state.area) && !state.isAutomated) {
      bark("Turning is disabled on this path.");
      return;
    }

    if (state.turnTickSounds) {
      audio.playRotationTick(false);
    }

    if (state.turnMode === 'DPad') {
      const speedScale = (state.rotationSpeed || 50) / 50;
      // In DPad mode, delta 1/-1 turns by a small increment
      const degDelta = delta * 5 * speedScale; 
      const nextRotation = (state.rotation + degDelta + 360) % 360;
      
      // Determine direction label for announcements
      let nextDirection = state.direction;
      if (nextRotation >= 337.5 || nextRotation < 22.5) nextDirection = 'North';
      else if (nextRotation >= 22.5 && nextRotation < 67.5) nextDirection = 'Northeast';
      else if (nextRotation >= 67.5 && nextRotation < 112.5) nextDirection = 'East';
      else if (nextRotation >= 112.5 && nextRotation < 157.5) nextDirection = 'Southeast';
      else if (nextRotation >= 157.5 && nextRotation < 202.5) nextDirection = 'South';
      else if (nextRotation >= 202.5 && nextRotation < 247.5) nextDirection = 'Southwest';
      else if (nextRotation >= 247.5 && nextRotation < 292.5) nextDirection = 'West';
      else if (nextRotation >= 292.5 && nextRotation < 337.5) nextDirection = 'Northwest';

      // Only announce degrees if they cross a 45 degree threshold or it's a fixed interval
      const oldRotationThreshold = Math.floor(state.rotation / 45);
      const newRotationThreshold = Math.floor(nextRotation / 45);
      
      if (oldRotationThreshold !== newRotationThreshold) {
        const msg = `${Math.floor(nextRotation)} degrees. Facing ${nextDirection}`;
        speak(msg, 'EN_US');
        announceToScreenReader(msg);
      }
      
      setGameState(prev => ({ ...prev, rotation: nextRotation, direction: nextDirection }));
    } else {
      const currentIndex = DIRECTIONS.indexOf(state.direction);
      const nextIndex = (currentIndex + delta + DIRECTIONS.length) % DIRECTIONS.length;
      const nextDirection = DIRECTIONS[nextIndex];
      const nextRotation = nextIndex * 45;
      const turnDir = delta === -1 ? "left" : "right";
      const msg = state.notifications.truncateTurning ? nextDirection : `Turning ${turnDir}. Facing ${nextDirection}`;
      
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      
      setGameState(prev => ({ ...prev, direction: nextDirection, rotation: nextRotation }));
    }
  }, [announceToScreenReader, bark, speak]);

  const jump = useCallback(() => {
    if (gameStateRef.current.showDiagnostics) DiagnosticManager.logInteraction('Jump');
    if (!gameState.isJumping) {
      const state = gameStateRef.current;
      const isRunning = keysPressed.current.has('ArrowUp') || 
                        (state.keyboardLayout === 'Arden Denis' && keysPressed.current.has('KeyW')) ||
                        state.targetSpeed > 0;
      const { area, level, direction, gridX, gridY, rotation } = state;
      
      // Elevator Logic: Jump to move elevator
      const isInsideElevator = (area === 'LobbyStairwayAndRamps' || area === 'SouthwestMezzanineStairwayAndRamps' || area === 'RastaManor2ndFloor' || area === 'Cellar') &&
                               gridX >= 980 && gridX <= 1000 && gridY >= 980 && gridY <= 1000;
      
      if (isInsideElevator) {
        audio.playElevatorButtonIntersection(gridX, gridY);
        // Announce floor beep and logical floor change is handled by movement or separate logic?
        // User says: "When inside the elevator; going north makes the elevator go up, and going south makes the elevator go down."
        // "pressing the jump key can help make use of this elevator easier... jump anywhere inside the elevator (plays a special rpre-recorded click... replacing a landing thump)"
        // It sounds like jumping is just for the button click effect or to "interact" if we are stationary.
        // Actually, the user says north/south moves it.
        speak("Elevator button clicked.", 'EN_US');
        setGameState(prev => ({ ...prev, isJumping: true }));
        setTimeout(() => {
          setGameState(prev => ({ ...prev, isJumping: false }));
        }, 500);
        return;
      }

      const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
      setGameState(prev => ({ ...prev, isJumping: true, isRunningJump: isRunning }));
      
      if (isRunning) {
        audio.playRunningJumpSound(area);
        
        // Move forward during jump using rotation for non-grid movement
        const jumpDistance = isPony ? 45 : 35; // Decoupled pony jump distance (no hardcoded values!)
        let nextX = gridX;
        let nextY = gridY;
        
        const is3D = state.visualPrefs === '3D' || state.visualPrefs === '3DPlus' || state.visualPrefs === 'Super3D';
        
        if (is3D || state.keyboardLayout === 'Arden Denis' || state.keyboardLayout === 'Cedella') {
          const moveAngle = rotation * Math.PI / 180;
          nextX += jumpDistance * Math.sin(moveAngle);
          nextY += jumpDistance * Math.cos(moveAngle);
        } else {
          switch(direction) {
            case 'North': nextY += jumpDistance; break;
            case 'South': nextY -= jumpDistance; break;
            case 'East': nextX += jumpDistance; break;
            case 'West': nextX -= jumpDistance; break;
          }
        }
        
        const collision = checkCollision(gridX, gridY, nextX, nextY, level, area, direction, state.doorwayStep, state);
        
        // Check for obstacle collision during the jump to mark it as jumped
        const jumpObstacleResult = checkObstacleCollision({ ...state, gridX: collision.nextX, gridY: collision.nextY, isJumping: true }, state.obstacles);

        if (collision.shouldBark && !isPony) {
          bark(collision.barkMsg, true, collision.barkCount);
        }

        setGameState(prev => {
          let nextObstacles = prev.obstacles;
          if (jumpObstacleResult.obstacle) {
            audio.playPointEarned();
            nextObstacles = prev.obstacles.map(o => o.id === jumpObstacleResult.obstacle!.id ? { ...o, isJumped: true } : o);
            speak(`You jumped over a ${jumpObstacleResult.obstacle.type}! +10 points.`, 'EN_US');
          }

          return {
            ...prev,
            gridX: collision.nextX,
            gridY: collision.nextY,
            area: collision.nextArea as any,
            level: collision.nextLevel as any,
            doorwayStep: collision.nextDoorwayStep,
            isLevelComplete: collision.isLevelComplete || false,
            score: jumpObstacleResult.obstacle ? prev.score + 10 : prev.score,
            obstaclesJumped: jumpObstacleResult.obstacle ? prev.obstaclesJumped + 1 : prev.obstaclesJumped,
            obstacles: nextObstacles
          };
        });
        
        if (collision.isBlocked && collision.wallDesc) {
          speak(collision.wallDesc, 'EN_US');
          announceToScreenReader(collision.wallDesc);
          audio.playWallHit(area);
        }
      } else {
        audio.playJumpSound(area);
        if (state.notifications.jump) {
          announceToScreenReader("Jump Notification");
        }
      }

      if (area === 'Foyer') {
        const ceilingMsg = level === 'Sky' ? "You jump high into the 20-foot space above the walkway." : "You jump high towards the 45-foot vaulted ceiling.";
        announceToScreenReader(ceilingMsg);
      }

      const jumpDuration = isPony 
        ? (isRunning ? 950 : 600) 
        : (isRunning ? 800 : 500); // Decoupled pony jump duration
      
      setTimeout(() => {
        audio.playPoodleThump(area); // Land thump
        setGameState(prev => ({ ...prev, isJumping: false, isRunningJump: false }));
      }, jumpDuration);
    }
  }, [gameState.isJumping, speak, announceToScreenReader, checkCollision, bark]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const state = gameStateRef.current;
      if (!state.isPlaying || isSettingsOpen) return;
      
      const now = Date.now();
      const isShift = e.shiftKey;

      // Register key press immediately for the movement loop
      keysPressed.current.add(e.code);
      
      // Prevent scrolling for arrow keys and space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }

      // Prevent repeat for toggle and one-shot actions
      const isOneShotKey = ['KeyH', 'KeyA', 'KeyD', 'Digit0', 'KeyE', 'KeyZ', 'KeyL', 'KeyC', 'KeyP', 'KeyG', 'KeyI', 'KeyQ', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'].includes(e.code);
      if (e.repeat && isOneShotKey) return;
      
      if (!e.repeat) {
        lastKeyTime.current[e.code] = now;
      }

      // Delegate to chosen Keyboard Layout via Library
      if (routeKeyboardEvent(e, state, setGameState, audio, speak, announceToScreenReader, gameStateRef, {
        bark,
        pet,
        love,
        lean,
        collar,
        jump,
        setShowGrid,
        setSynth: handleSetSynth
      }, aTapCount, aTapTimeout, aShiftTapCount, aShiftTapTimeout, lastKeyTime)) {
        e.preventDefault();
        return;
      }
      
      // Input Learn Logic
      if (state.isInputLearnActive) {
        const desc = getInputLearnDescription(e.code, state.keyboardLayout, isShift);
        if (desc) {
          speak(desc, 'EN_US');
          announceToScreenReader(desc);
        }
        return;
      }

      if (e.code === 'KeyK' && state.keyboardLayout === 'Arden Denis') {
        // Handled in Layout
      }

      // Strafing Toggle (Digit 6 for Cedella)
      if (e.code === 'Digit6' && state.keyboardLayout === 'Cedella') {
        // Handled in Layout
      }

      // Cruise Control for Cedella ([ and ])
      if (state.keyboardLayout === 'Cedella') {
        if (e.code === 'BracketLeft') {
          // Handled in Layout
        }
        if (e.code === 'BracketRight') {
          // Handled in Layout
        }
      }

      // Multi-tap handled in individual layouts to keep them current

      // Shift+T shortcuts for notifications (Removed to avoid confusion with Digit keys)
      if (isShift && keysPressed.current.has('KeyT')) {
        e.preventDefault();
        return;
      }

      // CST Toggle (Shift + 0)
      if (isShift && e.code === 'Digit0') {
        e.preventDefault();
        const next = !state.isCSTEnabled;
        speak(next ? "CST Clock Enabled (Chicago, IL)" : "CST Clock Disabled", 'EN_US');
        setGameState(prev => ({ ...prev, isCSTEnabled: next }));
        return;
      }

      // TTS Engine Toggle (Shift + E + E)
      if (isShift && e.code === 'KeyE') {
        const lastE = lastKeyTime.current['KeyE'] || 0;
        if (now - lastE < 500) {
          e.preventDefault();
          const next = state.ttsEngine === 'native' ? 'gemini' : 'native';
          speak(`Speech engine toggled to ${next}`, 'EN_US');
          setGameState(prev => ({ ...prev, ttsEngine: next }));
        }
        lastKeyTime.current['KeyE'] = now;
      }

      // TTS Toggle (Shift + Z + Z or Backslash for Arden Denis)
      const isTTSToggle = (isShift && e.code === 'KeyZ') || (state.keyboardLayout === 'Arden Denis' && e.code === 'Backslash');
      if (isTTSToggle) {
        const lastZ = lastKeyTime.current['KeyZ_prev'] || 0;
        if (e.code === 'Backslash' || (now - lastZ < 500)) {
          e.preventDefault();
          const next = !state.isTTSEnabled;
          audio.speak(next ? "TTS Enabled" : "TTS Disabled", 'EN_US');
          setGameState(prev => ({ ...prev, isTTSEnabled: next }));
          lastKeyTime.current['KeyZ_prev'] = 0;
          return;
        }
        lastKeyTime.current['KeyZ_prev'] = now;
      }

      // System Status (Shift + M)
      if (isShift && e.code === 'KeyM') {
        const msg = getSystemStatusDescription(gameState);
        speak(msg, 'EN_US');
        announceToScreenReader(msg);
        return;
      }

      // Diagnostics Toggle (Key 4)
      if (!isShift && !e.altKey && !e.ctrlKey && e.code === 'Digit4' && !state.choices) {
        const next = !state.showDiagnostics;
        setGameState(prev => ({ ...prev, showDiagnostics: next }));
        const diagMsg = next ? "Diagnostic system enabled." : "Diagnostic system disabled.";
        speak(diagMsg, 'EN_US');
        announceToScreenReader(diagMsg);
        return;
      }

      // Pixelation Toggle (Shift + Alt + P)
      if (isShift && e.altKey && e.code === 'KeyP') {
        e.preventDefault();
        const nextRatio = gameState.pixelRatio === 1 ? 0.5 : (gameState.pixelRatio === 0.5 ? 0.25 : 1);
        setGameState(prev => ({ ...prev, pixelRatio: nextRatio }));
        speak(`Pixelation set to ${nextRatio * 100} percent.`, 'EN_US');
        return;
      }

      // Poodle Interactions
      if (e.code === 'KeyT' && !isShift) {
        const nextMode = state.viewMode === 'Rider' ? 'POV' : 'Rider';
        setGameState(prev => ({ ...prev, viewMode: nextMode }));
        speak(`View mode toggled to ${nextMode === 'Rider' ? 'Rider View' : 'POV View'}`, 'EN_US');
      }

      if (e.code === 'KeyP' && !isShift) {
        pet();
      }
      if (e.code === 'KeyV') {
        const next = !state.isVisualDescriptionEnabled;
        setGameState(prev => ({ ...prev, isVisualDescriptionEnabled: next }));
        speak(next ? "Visual descriptions enabled." : "Visual descriptions disabled.", 'EN_US');
      }

      if ((e.code === 'ControlLeft' || e.code === 'ControlRight') && state.keyboardLayout !== 'Arden Denis') {
        audio.stopSpeech();
      }

      if (e.code === 'KeyI' && state.keyboardLayout === 'Arden Denis') {
        const nextTarget = Math.min(state.targetSpeed + 50, 300);
        setGameState(prev => ({ ...prev, targetSpeed: nextTarget }));
        speak(`Target speed increased to ${nextTarget}`, 'EN_US');
        return;
      }

      if (e.code === 'KeyK' && state.keyboardLayout === 'Arden Denis') {
        const nextTarget = Math.max(state.targetSpeed - 50, -150);
        setGameState(prev => ({ ...prev, targetSpeed: nextTarget }));
        speak(`Target speed decreased to ${nextTarget}`, 'EN_US');
        return;
      }

      if (((e.code === 'KeyI' && state.keyboardLayout !== 'Arden Denis') || (e.code === 'KeyQ' && state.keyboardLayout === 'Arden Denis'))) {
        const desc = getWallInteractionDescription(gameStateRef.current);
        if (desc) {
          speak(desc, 'EN_US');
          announceToScreenReader(desc);
        }
      }
      if (e.code === 'KeyK' && state.keyboardLayout === 'Arden Denis') {
        // Handled above
        return;
      }

      if (e.code === 'KeyG' && isShift && e.altKey) {
        setShowGrid(prev => !prev);
        const gridStatus = !showGrid ? "Developer Mode: Map view enabled." : "Developer Mode: Map view disabled.";
        speak(gridStatus, 'EN_US');
        announceToScreenReader(gridStatus);
      }
      if (e.code === 'KeyL') {
        lean();
      }
      
      const isBarkKey = (e.code === 'KeyS' && !isShift && state.keyboardLayout !== 'Arden Denis') ||
                        (e.code === 'KeyO' && state.keyboardLayout === 'Arden Denis');

      if (isBarkKey) {
        if (!barkIntervalRef.current) {
          const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
          const barkMsg = isPony ? "The Pink Pony neighs." : "The poodle barks elegantly.";
          const barkInterval = isPony ? 625 : MOVE_COOLDOWN; // 25% more unique / custom interval for the pony!
          bark(barkMsg, true);
          barkIntervalRef.current = setInterval(() => {
            bark(barkMsg, true);
          }, barkInterval);
        }
      }
      if (e.code === 'KeyC') {
        collar();
      }
      if (e.code === 'KeyH' && !isShift) {
        love();
      }

      // Choice selection or Notification Toggles
      if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].includes(e.code)) {
        if (state.choices) {
          const choiceIndex = parseInt(e.code.slice(-1)) - 1;
          if (choiceIndex >= 0 && choiceIndex < state.choices.length) {
            const choice = state.choices[choiceIndex];
            speak(`Choice ${choiceIndex + 1}: ${choice} selected.`, 'EN_US');
            // Handle specific choices here
            if (choice === "Go on an adventure") {
              speak("Leaving the staging level. Adventure begins!", 'EN_US');
              setGameState(prev => ({ ...prev, choices: null }));
            } else if (choice === "Have tea") {
              speak("You are now having tea inside the grand house.", 'EN_US');
              setGameState(prev => ({ ...prev, choices: null }));
            }
            return; // Exit after choice
          }
        }
        
        // Use as notification toggles if no choices active
        let msg = "";
        let nextNotifs = { ...state.notifications };
        
        if (e.code === 'Digit1') {
          if (state.ridingAnimal === 'Camreon') {
            nextNotifs.cluck = !state.notifications.cluck;
            msg = nextNotifs.cluck ? "Cluck Notifications Enabled" : "Cluck Notifications Disabled";
          } else {
            nextNotifs.bark = !state.notifications.bark;
            msg = nextNotifs.bark ? "Bark Notifications Enabled" : "Bark Notifications Disabled";
          }
        } else if (e.code === 'Digit2') {
          nextNotifs.jump = !state.notifications.jump;
          msg = nextNotifs.jump ? "Jump Notifications Enabled" : "Jump Notifications Disabled";
        } else if (e.code === 'Digit3') {
          nextNotifs.jumpForward = !state.notifications.jumpForward;
          msg = nextNotifs.jumpForward ? "Jump Forward Notifications Enabled" : "Jump Forward Notifications Disabled";
        } else if (e.code === 'Digit4') {
          // Now used for Diagnostics at top level, but if we reached here 
          // it means it didn't trigger or we want to handle it here.
          // Since we want Digit4 for diagnostics, we don't do anything here
          // if it's just a notification toggle.
          return; 
        } else if (e.code === 'Digit5') {
            nextNotifs.announceDirection = !state.notifications.announceDirection;
            msg = nextNotifs.announceDirection ? "Direction Announcements Enabled" : "Direction Announcements Disabled";
          }
          
          setGameState(prev => ({ ...prev, notifications: nextNotifs }));
          speak(msg, 'EN_US');
          announceToScreenReader(msg);
        }

      if (e.code === 'Space') {
        jump();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const state = gameStateRef.current;
      if (isSettingsOpen) return;
      const now = Date.now();
      const pressDuration = now - (lastKeyTime.current[e.code] || 0);

      const isBarkKeyRelease = (e.code === 'KeyS' && state.keyboardLayout !== 'Arden Denis') ||
                               (e.code === 'KeyO' && state.keyboardLayout === 'Arden Denis');

      if (isBarkKeyRelease) {
        if (barkIntervalRef.current) {
          clearInterval(barkIntervalRef.current);
          barkIntervalRef.current = null;
        }
      }

      keysPressed.current.delete(e.code);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [speak, announceToScreenReader, jump, isSettingsOpen]);

  // Time tracking for Adventure Path
  useEffect(() => {
    let interval: any;
    if (gameState.isPlaying) {
      interval = setInterval(() => {
        const state = gameStateRef.current;
        const isAdventurePathArea = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench', 'Soca_Path'].includes(state.area);
        if (isAdventurePathArea) {
          setGameState(prev => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState.isPlaying, isSettingsOpen]);

  // Goat sound interval logic
  useEffect(() => {
    if (!gameState.isPlaying || isSettingsOpen) return;
    
    DiagnosticManager.log("Game started. Diagnostic system active.", "info");
    
    const interval = setInterval(() => {
      handleGoatSchedule(gameStateRef.current.area, audio, announceToScreenReader);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [gameState.isPlaying, announceToScreenReader, isSettingsOpen]);

  // Game Loop for continuous movement
  useEffect(() => {
    if (!gameState.isPlaying) return;

    const loop = (time: number) => {
      if (isSettingsOpen) {
        keysPressed.current.clear(); // Ensure no keys are stuck
        movementRequestRef.current = requestAnimationFrame(loop);
        return;
      }
      
      const state = gameStateRef.current;
      
      // Diagnostics: Record frame performance
      if (lastFrameTime.current) {
        DiagnosticManager.recordFrame(time - lastFrameTime.current);
      }
      lastFrameTime.current = time;
      
      // State Integrity Check
      if (time % 1000 < 20) { // Check roughly once per second
        const integrity = DiagnosticManager.checkStateIntegrity(state);
        if (!integrity.healthy) {
          integrity.issues.forEach(issue => DiagnosticManager.log(`Integrity Issue: ${issue}`, 'warning'));
        }
      }
      
      if (state.isPositioningEnabled) {
        handlePreciseMovement(time);
      } else {
        handleStandardMovement(time);
      }
      
      movementRequestRef.current = requestAnimationFrame(loop);
    };

    const handleStandardMovement = (time: number) => {
      const state = gameStateRef.current;
      
      const inputCtx: InputContext = {
        gameState: state,
        keysPressed: keysPressed.current,
        time,
        lastMoveTime: lastMoveTime.current,
        lastRotateTime: lastRotateTime.current,
        lastJoystickRotationTime: lastJoystickRotationTime.current,
        lastAnnouncedJoystickAngle: lastAnnouncedJoystickAngle.current || 0,
        audio,
        systems: {
          screenReader: ScreenReader,
          audio: AudioManager,
          state: ActionDispatcher,
          ai: GeminiService,
          automation: AutomationManager,
          diagnostics: DiagnosticManager
        },
        speak,
        announceToScreenReader: (text) => screenReaderRef.current?.announce(text),
        moveForward,
        moveReverse,
        rotate,
        setGameState
      };

      const results = handleMovementInput(inputCtx, lastReactUpdateTime.current);

      if (results.lastMoveTime !== undefined) lastMoveTime.current = results.lastMoveTime;
      if (results.lastRotateTime !== undefined) lastRotateTime.current = results.lastRotateTime;
      if (results.lastJoystickRotationTime !== undefined) lastJoystickRotationTime.current = results.lastJoystickRotationTime;
      if (results.lastAnnouncedJoystickAngle !== undefined) lastAnnouncedJoystickAngle.current = results.lastAnnouncedJoystickAngle;
      if (results.lastReactUpdateTime !== undefined) lastReactUpdateTime.current = results.lastReactUpdateTime;
    };

    const handlePreciseMovement = (time: number) => {
      const state = gameStateRef.current;
      const now = Date.now();
      if (state.isAutomated) return;

      if (!lastFrameTime.current) {
        lastFrameTime.current = time;
        return;
      }
      let dt = (time - lastFrameTime.current) / 1000; // seconds
      if (dt > 0.1) dt = 0.1; // Clamp dt to prevent large jumps
      lastFrameTime.current = time;

      const update = calculateMovement(
        state,
        keysPressed.current,
        dt,
        now,
        lastRotateTime.current
      );

      const { gridX: nextX, gridY: nextY, speed: newSpeed, rotation: newRotation, direction: currentDir, strafeSpeed, announcement } = update;

      if (announcement) {
        speak(announcement, 'EN_US');
        announceToScreenReader(announcement);
        lastRotateTime.current = now;
      }

      // Determine travel direction for collisions and sounds
      const isUp = keysPressed.current.has('ArrowUp') || (state.keyboardLayout === 'Arden Denis' && keysPressed.current.has('KeyW'));
      const isDown = keysPressed.current.has('ArrowDown') || (state.keyboardLayout === 'Arden Denis' && keysPressed.current.has('KeyS'));
      
      if (isUp || isDown) {
        if (now - lastMoveTime.current > 1000) {
          if (state.notifications.announceDirection) {
            const msg = isUp ? "Moving forward." : "Backing up.";
            announceToScreenReader(msg);
          }
          lastMoveTime.current = now;
        }
      }

      // Sound logic for precise movement (REMOVED - replaced by distance-based logic below)
      
      const collision = checkCollision(
        state.gridX, 
        state.gridY, 
        nextX, 
        nextY, 
        state.level as any, 
        state.area, 
        currentDir,
        state.doorwayStep,
        state
      );

      let announcementUpdates = checkAnnouncementFlags(state, collision.nextArea, collision.nextX, collision.nextY);

      let newState = { ...state, ...announcementUpdates };
      if (collision.isBlocked) {
        DiagnosticManager.logCollision(collision.nextX, collision.nextY, state.area, collision.wallDesc);
        newState = {
          ...newState,
          gridX: collision.nextX,
          gridY: collision.nextY,
          speed: 0,
          rotation: newRotation,
          direction: currentDir,
          doorwayStep: collision.nextDoorwayStep,
          isRampStep: collision.isRampStep || false,
          isDescending: collision.isDescending || false,
          area: collision.nextArea as any,
          level: collision.nextLevel as any,
          isLevelComplete: collision.isLevelComplete || false,
        };
        if (collision.wallDesc) {
          speak(collision.wallDesc, 'EN_US');
          announceToScreenReader(collision.wallDesc);
          audio.playWallHit(state.area);
        }
      } else {
        if (Math.abs(newSpeed) > 1) {
          DiagnosticManager.logMovement(collision.nextX, collision.nextY, state.area, newSpeed);
        }
        newState = {
          ...newState,
          gridX: collision.nextX,
          gridY: collision.nextY,
          speed: newSpeed,
          rotation: newRotation,
          direction: currentDir,
          doorwayStep: collision.nextDoorwayStep,
          isRampStep: collision.isRampStep || false,
          isDescending: collision.isDescending || false,
          area: collision.nextArea as any,
          level: collision.nextLevel as any,
          isLevelComplete: collision.isLevelComplete || false,
        };
        if (collision.msg) {
          speak(collision.msg, 'EN_US');
          announceToScreenReader(collision.msg);
        }
      }

      // Handle Area Announcements (Consolidated)
      const announceEnv = (msg: string) => {
        let finalMsg = msg;
        if (newSpeed < 0) {
          finalMsg = finalMsg.replace(/reached/g, "backed up to");
          finalMsg = finalMsg.replace(/entered/g, "backed up into");
          finalMsg = finalMsg.replace(/to the (North|South|East|West)/g, "behind you to the $1");
        }
        speak(finalMsg, 'EN_US');
      }

      const handleEnvironmentAnnouncements = (updates: Partial<GameState>) => {
        if (updates.hasAnnouncedSouthwestRectangle) announceEnv(FOYER_DESCRIPTIONS.SOUTHWEST_RECTANGLE);
        if (updates.hasAnnouncedSkyRampAscent) announceEnv("You are starting your ascent up the Sky Ramp towards the Mezzanine.");
        if (updates.hasAnnouncedSkyRampDescent) announceEnv("You are starting your descent down the Sky Ramp towards the floor foyer.");
        if (updates.hasAnnouncedSouthwestStairwayEntry) announceEnv("You have entered the Southwest Stairway and Ramp area of the Lobby.");
        if (updates.hasAnnouncedPerimeterWalkway) announceEnv("You have reached the Perimeter Walkway of the Foyer Mezzanine.");
        if (updates.hasAnnouncedDishWasherRoom) announceEnv("You have entered the Boiler and Dish Washer Area.");
        if (updates.hasAnnouncedWindChimes && currentDir === 'North' && collision.nextY > Math.floor(nextDims.height * 0.8)) {
          announceEnv("The wind chimes from the garden are hanging here, tinkling softly in the breeze.");
        }
      };

      handleEnvironmentAnnouncements(announcementUpdates);

      // --- STEP LOGIC FOR PRECISE MOVEMENT ---
      const isShift = keysPressed.current.has('ShiftLeft') || keysPressed.current.has('ShiftRight');
      const getStepSize = (mode: string, shift: boolean) => {
        const isPony = state.ridingAnimal === 'Pink Pony' || state.ridingAnimal === 'pony' || state.ridingAnimal === 'Pony';
        let base = 4;
        if (isPony) {
          switch (mode) {
            case 'Very Slow Walk': base = 1.25; break;
            case 'Slow Walk': base = 2.5; break;
            case 'Walk': base = 5.0; break;
            case 'Trot': base = 10.0; break;
            case 'Canter': base = 15.0; break;
            case 'Gallop': base = 20.0; break;
          }
        } else {
          switch (mode) {
            case 'Very Slow Walk': base = 1; break;
            case 'Slow Walk': base = 2; break;
            case 'Walk': base = 4; break;
            case 'Trot': base = 8; break;
            case 'Canter': base = 12; break;
            case 'Gallop': base = 16; break;
          }
        }
        return shift ? base * 1.5 : base;
      };

      const stepDist = getStepSize(state.movementMode, isShift);
      const moveDist = Math.sqrt(Math.pow(collision.nextX - state.gridX, 2) + Math.pow(collision.nextY - state.gridY, 2));
      let nextAccumulated = state.accumulatedDistance + moveDist;
      let nextRampStepCount = state.rampStepCount;

      if (nextAccumulated >= stepDist && !collision.isBlocked) {
        const stepsToProcess = Math.floor(nextAccumulated / stepDist);
        nextAccumulated %= stepDist;

        for (let i = 0; i < stepsToProcess; i++) {
          // Play Step Sound
          if (state.movementMode === 'Walk') audio.playPoodleWalk(state.area, 0, 0, 0, state.ridingAnimal);
          else if (state.movementMode === 'Slow Walk') audio.playPoodleSlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
          else if (state.movementMode === 'Very Slow Walk') audio.playPoodleVerySlowWalk(state.area, 0, 0, 0, state.ridingAnimal);
          else audio.playPoodleGallop(state.area, 0, 0, 0, state.ridingAnimal);

          // Ramp Logic
          if (collision.isRampStep) {
            nextRampStepCount++;
            const beepStep = (nextRampStepCount % 5) || 5;
            audio.playRampBeep(beepStep, collision.isDescending);
            if (nextRampStepCount % 5 === 0) {
              bark("The Poodle Barks Elegantly (5-beep indicator)");
            }
          }
        }
      }

      // Reset ramp count if leaving ramp area
      if (collision.nextLevel !== state.level) {
        nextRampStepCount = 0;
      }

      newState = {
        ...newState,
        accumulatedDistance: nextAccumulated,
        rampStepCount: nextRampStepCount
      };

      // Spatial audio cues for Precise Movement
      const nextDims = AREA_DIMENSIONS[collision.nextArea] || { width: GRID_SIZE, height: GRID_SIZE };
      if (collision.nextArea === 'Garden') {
        if (currentDir === 'North' && collision.nextY > Math.floor(nextDims.height * 0.8)) {
          if (announcementUpdates.hasAnnouncedWindChimes) {
            speak("The wind chimes from the garden are hanging here, tinkling softly in the breeze.", 'EN_US');
          }
        }
      } else if (collision.nextArea === 'Foyer') {
        if (announcementUpdates.hasAnnouncedStreetSounds && currentDir === 'North') speak("The street sounds grow louder to the North.", 'EN_US');
      } else if (collision.nextArea === 'MeditationHall') {
        if (collision.nextY === Math.floor(nextDims.height * 0.2) && currentDir === 'South') {
          if (announcementUpdates.hasAnnouncedWindChimes) {
            speak("The wind chimes from the garden are clearer now.", 'EN_US');
          }
        }
      }

      // Elevated Path Barks for Precise Movement
      if (collision.nextArea === 'ElevatedPath') {
        const pathLength = AREA_DIMENSIONS.ElevatedPath.height;
        const progress = collision.nextY / pathLength;

        if (announcementUpdates.hasAnnouncedElevatedPathEntry) {
          bark("The Poodle Barks Elegantly (Entry)", true, 3);
        } else if (progress > 0.4 && progress < 0.5 && announcementUpdates.hasAnnouncedElevatedPathHalf1) {
          bark("The Poodle Barks Elegantly (Halfway Approach)", true, 4);
        } else if (progress > 0.5 && progress < 0.6 && announcementUpdates.hasAnnouncedElevatedPathHalf2) {
          bark("The Poodle Barks Elegantly (Halfway Passed)", true, 4);
        }
      }

      // Update ref synchronously for physics
      gameStateRef.current = newState;
      
      // Throttle React state updates to ~30fps to save CPU/RAM
      // Only update if state actually changed to prevent idle re-renders
      if (time - lastReactUpdateTime.current > 33) {
        if (newState.gridX !== state.gridX || 
            newState.gridY !== state.gridY || 
            newState.rotation !== state.rotation || 
            newState.speed !== state.speed ||
            newState.direction !== state.direction) {
          setGameState(newState);
        }
        lastReactUpdateTime.current = time;
      }
    };

    movementRequestRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(movementRequestRef.current);
  }, [gameState.isPlaying, gameState.isPositioningEnabled, moveForward, moveReverse, rotate, isSettingsOpen]);

  // Automation Sequence Handler
  useEffect(() => {
    if (gameState.automationStep === 0 || isSettingsOpen) return;

    const currentDims = AREA_DIMENSIONS[gameState.area] || { width: GRID_SIZE, height: GRID_SIZE };
    const step = gameState.automationStep;
    let timeout: any;

    if (step === 1) {
      // Step 1: Moving North from 1x1 to 1xSW_RECT_Y_MAX
      timeout = setTimeout(() => {
        speak(`Poodle begins moving North from 1x1 towards the turn point at 1x${SW_RECT_Y_MAX}.`, 'EN_US');
        setGameState(prev => ({ 
          ...prev, 
          gridX: 1, 
          gridY: SW_RECT_Y_MAX, 
          direction: 'North',
          automationStep: 2 
        }));
      }, 5000); // Increased duration
    } else if (step === 2) {
      // Step 2: Turning Right (East) at 1xSW_RECT_Y_MAX
      timeout = setTimeout(() => {
        speak(`Turning right at 1x${SW_RECT_Y_MAX}. Now facing East towards the grand tapestry.`, 'EN_US');
        setGameState(prev => ({ 
          ...prev, 
          direction: 'East',
          automationStep: 3 
        }));
      }, 5000); // Increased duration
    } else if (step === 3) {
      // Step 3: Moving East past 8xSW_RECT_Y_MAX
      timeout = setTimeout(() => {
        speak(`Moving East, passing 8x${SW_RECT_Y_MAX}. The grand tapestry is ahead.`, 'EN_US');
        setGameState(prev => ({ 
          ...prev, 
          gridX: 8, 
          gridY: SW_RECT_Y_MAX,
          automationStep: 4 
        }));
      }, 5000); // Increased duration
    } else if (step === 4) {
      // Step 4: Reaching the Grand Tapestry at currentDims.width x SW_RECT_Y_MAX
      timeout = setTimeout(() => {
        speak(`Reached the grand tapestry at ${currentDims.width}x${SW_RECT_Y_MAX}! The performance is complete. Automatically returning to the North door.`, 'EN_US');
        setGameState(prev => ({ 
          ...prev, 
          gridX: currentDims.width / 2, 
          gridY: currentDims.height,
          direction: 'South',
          isAutomated: false, 
          automationStep: 0 
        }));
        keysPressed.current.clear();
      }, 5000); // Increased duration
    }

    return () => clearTimeout(timeout);
  }, [gameState.automationStep, jump, speak, isSettingsOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (time: number) => {
      // Fully halt rendering when tab is hidden or minimized to pull system draw to 100% idle
      if (document.visibilityState === 'hidden') {
        renderRequestRef.current = requestAnimationFrame(render);
        return;
      }

      const hw = hardwareProfile.current;
      const state = gameStateRef.current;

      // Synchronize active diagnostics state on the manager
      DiagnosticManager.showDiagnostics = !!state.showDiagnostics;
      
      // Dynamically throttle rendering to 15 FPS when running in inactive/blurred background windows
      const isFocused = document.hasFocus();
      const fpsLimit = isFocused ? hw.targetFPS : Math.min(15, hw.targetFPS);
      const interval = 1000 / fpsLimit;
      if (time - lastRenderTime.current < interval) {
        renderRequestRef.current = requestAnimationFrame(render);
        return;
      }
      lastRenderTime.current = time;

      const cstDate = getCSTTime();
      const currentHour = cstDate.getHours();
      
      // Calculate AI Environmental Context
      const envContext: EnvironmentalContext = {
        area: state.area,
        level: state.level,
        hour: currentHour,
        isOutdoor: isOutdoorArea(state.area),
        isEnclosed: !isOutdoorArea(state.area)
      };

      // Get AI Directives
      const directives = InGame_AI_System.getEnvironmentalDirectives(envContext);
      
      // Update Sound Manager with AI context
      audio.updateAIContext(envContext);

      const lighting = directives.lighting.mode;
      const isNight = lighting === 'Night';

      applyLegacyConstraints(ctx);

      // Visual Preference: 2D Mode
      if (state.visualPrefs === '2D') {
        draw2DView(ctx, GAME_WIDTH, GAME_HEIGHT, state);
        renderRequestRef.current = requestAnimationFrame(render);
        return;
      }

      // Pixelation support
      let pixelRatio = state.visualPrefs === 'Auto' ? state.pixelRatio : 
                        (state.visualPrefs === 'Simulated3D' ? 0.5 : 
                        (state.visualPrefs === 'Super3D' ? 1.5 : 
                        (state.visualPrefs === '3DPlus' ? 1.2 : 1)));
      
      // Auto-recalibration for legacy hardware (e.g. iPad)
      if (state.visualPrefs === 'Auto' && hw.isLegacy) {
        pixelRatio = 0.75; // Save ~44% of pixel processing
      }

      if (pixelRatio < 1) {
        ctx.save();
        ctx.scale(pixelRatio, pixelRatio);
        // Adjust width/height for scaled context
        const sw = GAME_WIDTH / pixelRatio;
        const sh = GAME_HEIGHT / pixelRatio;
        
        // Ultra Black for night skies
        ctx.fillStyle = isNight ? '#000000' : '#050505';
        ctx.fillRect(0, 0, sw, sh);

        const { area, isLeaning, isGraspingCollar } = state;

        // Draw Environment
        drawEnvironment(ctx, sw, sh, state, Date.now() / 1000);
        drawWorldObjects(ctx, sw, sh, state, Date.now() / 1000);

        // Draw Window Views
        drawWindowViews(ctx, sw, sh, state, Date.now() / 1000, cstDate);

        if (state.viewMode === 'Rider') {
          if (state.visualPrefs === 'Active3D') {
            drawPoodle3D(ctx, sw, sh, Date.now() / 1000, 0); 
          } else {
            // Draw Poodle (Rider's View - 3rd Person)
            const { ridingAnimal } = state;
            const isAbigay = ridingAnimal === 'Abigay Rose Kone';
            const isAnninne = ridingAnimal === 'Anninne-Amelia Rose Julisus';
            const isEmerald = ridingAnimal === 'Emerald Rose Kone';
            
            if (isAbigay) {
              drawPoodleRiderView(ctx, sw, sh, isLeaning, isGraspingCollar, Date.now() / 1000);
            } else if (isAnninne) {
              drawAnninneAmeliaRiderView(ctx, sw, sh, isLeaning, isGraspingCollar, Date.now() / 1000);
            } else if (isEmerald) {
              drawEmeraldRiderView(ctx, sw, sh, isLeaning, isGraspingCollar, Date.now() / 1000);
            } else {
              drawAnimalRiderView(ctx, sw, sh, isLeaning, Date.now() / 1000, ridingAnimal);
            }
          }
        } else {
          // POV Poodle Rendering (1st Person)
          drawPoodlePOV(ctx, sw, sh, state.isJumping, isLeaning, isGraspingCollar, Date.now() / 1000);
        }

        ctx.restore();
      } else {
        // Ultra Black for night skies
        ctx.fillStyle = isNight ? '#000000' : '#050505';
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        const { area, isLeaning, isGraspingCollar, ridingAnimal, riderIdentity, viewMode, visualPrefs } = state;

        // Draw Environment
        drawEnvironment(ctx, GAME_WIDTH, GAME_HEIGHT, state, Date.now() / 1000);
        drawWorldObjects(ctx, GAME_WIDTH, GAME_HEIGHT, state, Date.now() / 1000);

        // Draw Window Views
        drawWindowViews(ctx, GAME_WIDTH, GAME_HEIGHT, state, Date.now() / 1000, cstDate);

        const isAbigay = ridingAnimal === 'Abigay Rose Kone';
        const isAnninne = ridingAnimal === 'Anninne-Amelia Rose Julisus';
        const isEmerald = ridingAnimal === 'Emerald Rose Kone';
        const isAbigail = ridingAnimal === 'Abigail';
        const isPhilip = riderIdentity === 'Philip';
        const timeOffset = Date.now() / 1000;

        if (viewMode === 'Rider') {
          if (visualPrefs === 'Active3D') {
            drawPoodle3D(ctx, GAME_WIDTH, GAME_HEIGHT, timeOffset, 0);
          } else {
            // Draw the Poodle/Animal
            if (isAbigay) {
              drawPoodleRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, isGraspingCollar, timeOffset);
            } else if (isAnninne) {
              drawAnninneAmeliaRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, isGraspingCollar, timeOffset);
            } else if (isEmerald) {
              drawEmeraldRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, isGraspingCollar, timeOffset);
            } else if (isAbigail) {
              drawAbigailPixelated(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, timeOffset);
            } else {
              drawAnimalRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, timeOffset, ridingAnimal);
            }

            // Draw Rider (Philip or Fairy-Rider)
            if (isPhilip) {
              // Philip's specific legs/hands/body
              drawPhilipLegs(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 50, isLeaning ? 40 : 0);
              drawPhilipHands(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 50, isLeaning ? 40 : 0);
            } else if (isAbigay || isAnninne) {
               // Default Fairy-Rider drawing is usually inside the poodle renderers for legacy reasons,
               // but we ensure Philip overrides if selected.
               // Actually, drawPoodleRiderView handles the Fairy-Rider internally.
            }
          }
        } else {
          // POV View
          if (isAbigail) {
             drawAbigailPOV(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, timeOffset);
          } else if (isAnninne) {
             drawAnninneAmeliaRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, isGraspingCollar, timeOffset); // Can use same for POV if optimized
          } else if (isAbigay || isEmerald) {
             drawPoodlePOV(ctx, GAME_WIDTH, GAME_HEIGHT, state.isJumping, isLeaning, isGraspingCollar, timeOffset);
          } else {
             drawAnimalRiderView(ctx, GAME_WIDTH, GAME_HEIGHT, isLeaning, timeOffset, ridingAnimal);
          }
          
          if (isPhilip) {
             drawPhilipPOV(ctx, GAME_WIDTH / 2, GAME_HEIGHT - 100, isGraspingCollar);
          } else if (ridingAnimal === 'Abigay Rose Kone' || ridingAnimal === 'Anninne-Amelia Rose Julisus' || ridingAnimal === 'Emerald Rose Kone') {
             drawPoodlePOV(ctx, GAME_WIDTH, GAME_HEIGHT, state.isJumping, isLeaning, isGraspingCollar, timeOffset);
          }
        }
        
        // Hybrid Mode: Scanlines
        if (state.visualPrefs === 'Hybrid') {
          ctx.save();
          ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
          for (let i = 0; i < GAME_HEIGHT; i += 4) {
            ctx.fillRect(0, i, GAME_WIDTH, 2);
          }
          ctx.restore();
        }

        // 3D+ Mode: Slight Bloom/Glow
        if (state.visualPrefs === '3DPlus') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.1;
          ctx.drawImage(canvas, 0, 0);
          ctx.restore();
        }

        // Super 3D Effects
        if (state.visualPrefs === 'Super3D') {
          ctx.save();
          ctx.globalAlpha = 0.05;
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 50; i++) {
            ctx.fillRect(Math.random() * GAME_WIDTH, Math.random() * GAME_HEIGHT, 1, 1);
          }
          ctx.restore();
        }
      }

      // Draw CST Clock if enabled (Always at full res for readability)
      if (state.isCSTEnabled) {
        ctx.save();
        const timeStr = cstDate.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        ctx.fillStyle = '#00ff00';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`CST: ${timeStr} (Chicago)`, 20, 30);
        ctx.restore();
      }

      // Babylon-Free Label (Canvas Overlay)
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('BABYLON-FREE CRAFTSMANSHIP', GAME_WIDTH - 10, 20);
      
      // Positioning Info
      if (state.isPositioningEnabled) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(10, 10, 250, 60);
        ctx.fillStyle = '#00ff00';
        ctx.font = '10px monospace';
        ctx.textAlign = 'left';
        const currentDims = AREA_DIMENSIONS[state.area] || { width: GRID_SIZE, height: GRID_SIZE };
        ctx.fillText(`POSITIONING ACTIVE`, 20, 25);
        if (state.useCoordinates) {
          ctx.fillText(`POS: ${getRelativePositionDescription(state.gridX, state.gridY, currentDims.width / 2, currentDims.height)}`, 20, 40);
        }
        if (state.showMeasurements) {
          ctx.fillText(`FEET: ${getFootage(state.gridX)}x${getFootage(state.gridY)}`, 20, 55);
        }
      }
      ctx.restore();

      renderRequestRef.current = requestAnimationFrame(render);
    };

    renderRequestRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(renderRequestRef.current);
  }, [gameState.isStarted, showLanding]);

  const handleUpdateNotifications = (notifs: GameState['notifications']) => {
    setGameState(prev => ({ 
      ...prev, 
      notifications: notifs,
      isVisualDescriptionEnabled: !!(notifs as any).visualDescription
    }));
  };

  const handleUpdateVisualPrefs = (pref: GameState['visualPrefs']) => {
    setGameState(prev => ({ ...prev, visualPrefs: pref }));
    speak(`Visual preference set to ${pref}`, 'EN_US');
  };

  const handleUpdateKeyboardLayout = (layout: GameState['keyboardLayout']) => {
    setGameState(prev => ({ ...prev, keyboardLayout: layout }));
    speak(`Keyboard layout set to ${layout}`, 'EN_US');
  };

  const handleApplySettings = (settings: Partial<GameState>) => {
    let updatedSettings = { ...settings };
    if (settings.ridingMode === 'Automated') {
      updatedSettings.isAutomated = true;
    } else if (settings.ridingMode === 'Explore' || settings.ridingMode === 'Choices') {
      updatedSettings.isAutomated = false;
    }
    setGameState(prev => ({ ...prev, ...updatedSettings }));
    speak("Settings applied successfully.", 'EN_US');
  };

  const handleResetSettings = () => {
    setGameState(prev => ({ 
      ...prev,
      geminiApiKey: '',
      aiStrength: 'Normal',
      ttsVoiceLanguage: 'EN_US',
      ttsVoiceName: '',
      ttsRate: 50,
      ttsPitch: 50,
      ttsTimbre: 50,
      ttsInflection: 50,
      aiVisualsEnabled: true,
      aiCharacterTTSEnabled: true,
      logTTSUsage: false,
      turnMode: 'Fixed',
      rotationSpeed: 50,
      turnTickSounds: true,
      virtualJoystickEnabled: true,
      playMode: '3D',
      ridingMode: 'Explore'
    }));
    speak("Settings reset to defaults.", 'EN_US');
  };

  if (isSettingsOpen) {
    return (
      <SettingsScreen 
        gameState={gameState}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleApplySettings}
        onReset={handleResetSettings}
      />
    );
  }

  if (showAd) {
    return (
      <InterstitialAd 
        onClose={() => {
          if (pendingState) {
            if (pendingState.type === 'START_GAME') {
              startGame(pendingState.isBeta, pendingState.viewMode, pendingState.riderIdentity);
            } else {
              setGameState(prev => ({ ...prev, ...pendingState }));
            }
            setPendingState(null);
          }
          setShowAd(false);
        }} 
      />
    );
  }

  if (gameState.isGameOver) {
    return (
      <ThanksForPlaying 
        score={gameState.score} 
        onRestart={() => {
          setPendingState({ type: 'START_GAME', isBeta: false });
          setShowAd(true);
        }}
        onBack={onBack}
      />
    );
  }

  if (showLanding && !isEmbedded) {
    return (
      <>
        <PoodleLandingPage 
          onStart={(selectedViewMode) => {
            setShowLanding(false);
            setRiderSelectViewMode(selectedViewMode);
            setShowRiderSelection(true);
          }} 
          onBack={onBack} 
          onOpenKeyboardModal={() => setIsKeyboardModalOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
          isExternalModalOpen={isKeyboardModalOpen || isSettingsOpen}
        />
        <KeyboardCommandsModal 
          isOpen={isKeyboardModalOpen} 
          onClose={() => setIsKeyboardModalOpen(false)} 
        />
      </>
    );
  }

  if (showRiderSelection) {
    return (
      <RiderSelection 
        onStartGame={(selectedRider) => {
          setShowRiderSelection(false);
          setPendingState({ 
            type: 'START_GAME', 
            isBeta: false, 
            viewMode: riderSelectViewMode, 
            riderIdentity: selectedRider
          });
          setShowAd(true);
        }}
        onBack={() => {
          setShowRiderSelection(false);
          setShowLanding(true);
        }}
      />
    );
  }

  if (gameState.isLevelComplete) {
    if (gameState.hasNextLevel) {
      return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 font-sans text-center">
          <div style={{ textAlign: 'center', verticalAlign: 'top', display: 'block', color: 'orange', backgroundColor: '#000000', borderWidth: '0px', padding: '3px', width: '99%', maxWidth: '99%' }}>
            <h1 className="text-5xl font-black uppercase italic mb-6">Great Work!</h1>
            <p className="text-xl mb-4">You passed the staging level, and you are ready to begin your adventure on the next level.</p>
            <p className="text-2xl font-bold mb-4">Score: {gameState.score}</p>
            <p className="text-lg mb-8">This is an example of scoring as you play this game.</p>
            <button 
              onClick={() => {
                setGameState(prev => ({ 
                  ...prev, 
                  isLevelComplete: false, 
                  area: 'Soca_Path',
                  level: 'Floor',
                  gridX: Math.floor(AREA_DIMENSIONS.Soca_Path.width / 2),
                  gridY: 1,
                  direction: 'North',
                  score: prev.score + 1000
                }));
                speak("Starting next level. You are now on the Soca Path.", 'EN_US');
              }}
              className="px-8 py-3 bg-emerald-600 text-white rounded-full font-bold text-lg hover:bg-emerald-500 transition-all active:scale-95"
            >
              Next Level
            </button>
          </div>
        </div>
      );
    } else {
      return (
        <ThanksForPlaying 
          score={gameState.score} 
          onRestart={() => {
            setGameState(INITIAL_STATE);
            setPendingState({ type: 'START_GAME', isBeta: false });
            setShowAd(true);
          }}
          onBack={onBack}
        />
      );
    }
  }

  return (
    <div className={`${isEmbedded ? 'w-full h-full' : 'min-h-screen'} bg-black text-white flex flex-col items-center font-sans pt-12`}>
      {/* Screen Reader Announcements */}
      <ScreenReaderManager ref={screenReaderRef} />

      <div className={`max-w-4xl w-full ${isEmbedded ? '' : 'space-y-8 p-4'}`}>
        {!isEmbedded && (
          <header className="flex justify-between items-center border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center border-2 border-white">
                <DogIcon className="text-white w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-pink-500"><a href="">Beta Edition of Poodle Ride Adventure</a></h1>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-emerald-900/30 text-emerald-400 text-[10px] font-bold rounded border border-emerald-500/20 tracking-widest uppercase">Babylon-Free</span>
                </div>
              </div>
            </div>
          </header>
        )}


        <main 
          className="relative focus:outline-none" 
          aria-label="Poodle Ride Adventure Game Screen. Use arrow keys to move, space to jump."
          tabIndex={0}
        >
          <div id="play-area" role="application" style={{ verticalAlign: 'top', display: 'block', width: '100%', maxWidth: '100%', marginTop: '0%', marginBottom: '0%', textAlign: 'center' }}>
            <div style={{ display: 'block', verticalAlign: 'top', width: '100%', maxWidth: '100%', marginTop: '1%', marginBottom: '5%', textAlign: 'center' }}>
              {/* Top Menu Bar */}
              <TopMenuBar 
                gameState={gameState}
                onToggleMute={() => setIsMuted(!isMuted)}
                selectedSynth={selectedSynth}
                onUpdateSynth={handleSetSynth}
                selectedBitMode={selectedBitMode}
                onUpdateBitMode={setSelectedBitMode}
                onUpdateNotifications={handleUpdateNotifications}
                onUpdateVisualPrefs={handleUpdateVisualPrefs}
                onUpdateKeyboardLayout={handleUpdateKeyboardLayout}
                onToggleCoordinates={() => setGameState(prev => ({ ...prev, useCoordinates: !prev.useCoordinates }))}
                showGrid={showGrid}
                onToggleGrid={() => setShowGrid(!showGrid)}
                onOpenSettings={() => setIsSettingsOpen(true)}
                onBack={onBack}
              />
            </div>
            <div className={`${isEmbedded ? 'w-full h-full' : 'rounded-2xl overflow-hidden border-4 border-pink-900 bg-black aspect-[4/3] shadow-[0_0_50px_rgba(236,72,153,0.1)]'} relative flex items-center justify-center`}>
              <canvas 
                ref={canvasRef} 
                width={GAME_WIDTH} 
                height={GAME_HEIGHT} 
                className="w-full h-full object-contain" 
                role="img"
                aria-label="Beta Edition Of Poodle Ride Adventure Game View" 
                autoFocus
              />

              <AnimatePresence>
                {showGrid && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                  >
                    <div className="relative">
                      <button 
                        onClick={() => setShowGrid(false)}
                        className="absolute -top-4 -right-4 w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-pink-500 transition-colors z-[60]"
                      >
                        <X className="w-5 h-5" />
                      </button>
                      <FloorFoyerGrid 
                        playerX={gameState.gridX} 
                        playerY={gameState.gridY} 
                        area={gameState.area} 
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
        
        {/* Multiple Choice System - Only appears when choices are set and conditions are met */}
        <MultipleChoiceOverlay 
          choices={gameState.choices} 
          onSelect={(choice, index) => {
            speak(`Choice ${index + 1}: ${choice} selected.`, 'EN_US');
            // Additional choice logic could go here
          }}
        />

        {!isEmbedded && <GameFooter state={gameState} setGameState={setGameState} />}
      </div>
      <KeyboardCommandsModal 
        isOpen={isKeyboardModalOpen} 
        onClose={() => setIsKeyboardModalOpen(false)} 
      />
      <InventoryMenu state={gameState} />
      <AnimatePresence>
        {gameState.isPoodleSelectionOpen && (
          <PoodleSelectionMenu 
            state={gameState} 
            setGameState={setGameState} 
            speak={(m) => audio.speak(m, 'EN_US')} 
            audio={audio}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
