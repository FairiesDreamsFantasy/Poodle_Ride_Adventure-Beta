import { useEffect, useRef } from 'react';
import { GameState, AREA_DIMENSIONS, getCSTTime, isOutdoorArea } from '../Logic/Engine/GameLogic';
import { SoundManager } from '../Sound/SoundManager';
import { getObstacleBeepInterval } from '../Building_Blocks/Obstacles/ObstacleManager';

export function useAudioEnvironment(
  gameState: GameState,
  gameStateRef: React.MutableRefObject<GameState>,
  audio: SoundManager,
  announceToScreenReader: (text: string) => void
) {
  const ambientIntervalRef = useRef<any>(null);

  // Obstacle beep logic
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isMuted) {
      const interval = setInterval(() => {
        const state = gameStateRef.current;
        const beepInterval = getObstacleBeepInterval(state, state.obstacles);
        if (beepInterval) {
          audio.playAscendingBeep(1); // Play a beep to indicate proximity
        }
      }, 500); // Check every 500ms
      return () => clearInterval(interval);
    }
  }, [gameState.isPlaying, gameState.isMuted, audio, gameStateRef]);

  // Ambient sound mixing
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isMuted) {
      ambientIntervalRef.current = setInterval(() => {
        const { gridY, area } = gameStateRef.current;
        const cstDate = getCSTTime();
        const hour = cstDate.getHours();

        const currentDims = AREA_DIMENSIONS[area] || { width: 40, height: 40 };
        if (area === 'Foyer') {
          // FOYER STREET SOUND ALGORITHM
          // Range: 1600ft to 2000ft from South Wall (Y-axis)
          // 2000ft (North Wall edge): Original Loudness (0.05)
          // 1600ft (400ft from North Wall): Lowest Audible (0.005)
          const transitionStart = 1600;
          const transitionEnd = 2000;
          
          if (gridY > transitionStart) {
            const range = transitionEnd - transitionStart;
            const t = Math.max(0, Math.min(1, (gridY - transitionStart) / range));
            
            const maxVol = 0.05;
            const minVol = 0.005;
            const volume = minVol + (maxVol - minVol) * t;
            
            // Bass effect algorithm for facing South
            let filterFreq = 400;
            if (gameStateRef.current.direction === 'South') {
               filterFreq = 220; // Added bassiness when facing away
            }
            
            audio.playAmbientStreet(0, 0, -1, volume, filterFreq);
          }
          // Chimes to the South (low Y)
          if (gridY < currentDims.height * 0.2) {
            audio.playAmbientChimes(0, 0, 1); // Revert South to +Z
          }
        } else if (area === 'MeditationHall') {
          // Chimes to the South end of Meditation Hall
          if (gridY < currentDims.height * 0.2) {
            audio.playAmbientChimes(0, 0, 1);
          }
        } else if (area === 'BackPorch') {
          // Chimes at North and South ends of Back Porch
          if (gridY > currentDims.height * 0.8 || gridY < currentDims.height * 0.2) {
            audio.playAmbientChimes(0, 0, 0);
          }
        } else if (area === 'Garden') {
          // Railway rumble to the South (low Y)
          if (gridY < currentDims.height * 0.2) {
            audio.playRailwayRumble(0, 0, 1);
          }
          // Street sounds faintly to the North
          if (gridY > currentDims.height * 0.8) {
            audio.playAmbientStreet(0, 0, -1);
          }
          // Wind in bushes
          if (Math.random() < 0.3) {
            audio.playWindInBushes(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
          }
          // Opossum hunting sounds from 22:00 to 06:30
          if ((hour >= 22 || hour < 6) || (hour === 6 && cstDate.getMinutes() < 30)) {
            if (Math.random() < 0.1) {
              audio.playOpossumHunt(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
            }
          }
        } else if (area === 'FrontPorch' || area === 'Sidewalk' || area === 'Street') {
          // Street sounds are louder here
          audio.playAmbientStreet(0, 0, 0);
          // Occasional wind/bird sounds
          if (Math.random() < 0.2) {
            audio.playWindInBushes(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
          }
        } else if (area === 'AdventureHouseFoyer') {
          // Rocking goat sound
          if (Math.random() < 0.4) {
            audio.playRockingGoat(0, 0, 0);
          }
        } else if (area === 'AdventureHouseTeaRoom') {
          // Rocking horse sound
          if (Math.random() < 0.5) {
            audio.playRockingHorse(0, 0, 0);
          }
        } else if (area === 'AdventureHouseMusicRoom') {
          // Piano music
          audio.playPianoMusic(0, 0, 0);
        } else if (area === 'AdventureHouseTrenchHallway') {
          // Bulldog and Yellow Poodle barks
          if (Math.random() < 0.3) {
            audio.playBulldogBark(-1, 0, 0);
          }
          if (Math.random() < 0.3) {
            audio.playYellowPoodleBark(1, 0, 0);
          }
        } else if (area === 'PablotsFarm' || area === 'PablotsPonyField') {
          // Farm ambient sounds
          audio.playAmbientFarm(0, 0, 0);
        }
      }, 3000);
    } else {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    }
    return () => {
      if (ambientIntervalRef.current) clearInterval(ambientIntervalRef.current);
    };
  }, [gameState.isPlaying, gameState.isMuted, audio, gameStateRef]);

  // Goat sound interval logic
  useEffect(() => {
    if (!gameState.isPlaying) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      
      // Goat schedule: 17:00 to 07:00
      const isGoatActive = hour >= 17 || hour < 7;
      const currentArea = gameStateRef.current.area;
      const isOutdoor = isOutdoorArea(currentArea);

      // Every 15 minutes (0, 15, 30, 45) - Non-negotiable schedule
      if (isGoatActive && isOutdoor && minutes % 15 === 0 && seconds === 0) {
        const isHourly = minutes === 0;
        audio.playGoatSound(isHourly, currentArea);
        if (currentArea === 'Garden' && isHourly) {
          const msg = "A goat lets out a long, resonant bleat across the garden. It is exactly on the hour.";
          announceToScreenReader(msg);
        }
      }
      
      // Random munching in garden
      if (isGoatActive && currentArea === 'Garden' && Math.random() < 0.05) {
        audio.playGoatMunch();
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [gameState.isPlaying, announceToScreenReader, audio, gameStateRef]);
}
