import { GameState, AREA_DIMENSIONS, GRID_SIZE, getCSTTime } from '../../Logic/GameLogic';
import { SoundManager } from '../../Sound/SoundManager';

/**
 * Ambient environmental sound logic.
 * Part of the "A" section of the modular Imports library.
 */

export function triggerAmbientSounds(gameState: GameState, audio: SoundManager) {
  const { gridY, area } = gameState;
  const cstDate = getCSTTime();
  const hour = cstDate.getHours();

  const currentDims = AREA_DIMENSIONS[area] || { width: GRID_SIZE, height: GRID_SIZE };
  
  if (area === 'Foyer') {
    if (gridY > currentDims.height * 0.8) {
      audio.playAmbientStreet(0, 0, -1);
    }
  } else if (area === 'Soca_Path') {
    if (Math.random() < 0.1) {
      audio.playWindInBushes(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
    }
  } else if (area.startsWith('Allisons')) {
    audio.playAmbientStreet(0, 0, 0);
  } else if (area === 'Garden') {
    if (gridY > currentDims.height * 0.8) {
      audio.playAmbientChimes(0, 0, -1);
    }
    if (gridY < currentDims.height * 0.2) {
      audio.playRailwayRumble(0, 0, 1);
    }
    if (gridY > currentDims.height * 0.8) {
      audio.playAmbientStreet(0, 0, -1);
    }
    if (Math.random() < 0.3) {
      audio.playWindInBushes(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
    }
    if ((hour >= 22 || hour < 6) || (hour === 6 && cstDate.getMinutes() < 30)) {
      if (Math.random() < 0.1) {
        audio.playOpossumHunt(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
      }
    }
  } else if (area === 'FrontPorch' || area === 'BackPorch' || area === 'Sidewalk' || area === 'Street') {
    audio.playAmbientStreet(0, 0, -1);
    if (Math.random() < 0.2) {
      audio.playWindInBushes(Math.random() * 2 - 1, 0, Math.random() * 2 - 1);
    }
  } else if (area === 'MeditationHallLibrary') {
    // Street sounds muffled from North/West (foyer side)
    audio.playAmbientStreet(0, 0, 0); 

    // Windy Chimes from Garden/Foyer
    // South end of the library: chimes are louder and more prominent
    const isSouthEnd = gameState.gridY <= 100;
    const chimeProb = isSouthEnd ? 0.4 : 0.15;
    const chimeVol = isSouthEnd ? 0.6 : 0.3;

    if (Math.random() < chimeProb) {
      audio.playAmbientChimes(0, 0, 0); // Need to pass volume if playAmbientChimes supports it
      // For now, let's just trigger them more often. 
      // If the sound manager doesn't support volume yet in the call, it will use default.
    }
    if (Math.random() < 0.1) {
      audio.playWindInBushes(0, 0, 0);
    }

    // Archway Reverberation from East (x2000, y1-20)
    // "archway reverberation sound from the east as the poodle is facing south or west... archway at y1 to y20, and x1 to x20 on the east wall."
    // Wait, the user said "y1 to y20, and x1 to x20 on the east wall".
    // If it's on the EAST wall, x is 2000. So x1 to x20 relative to East wall?
    // Probably means x=1980 to 2000.
    const isNearEastArchway = gameState.gridX >= currentDims.width - 20 && gameState.gridY <= 20;
    const isFacingReverbDir = gameState.direction === 'South' || gameState.direction === 'West';
    
    if (isNearEastArchway && isFacingReverbDir) {
      if (Math.random() < 0.3) {
        audio.playArchwayReverb(1, 0, 0); // Sound from the east
      }
    }
  } else if (area === 'MeditationHall') {
    // South end of the hall has audible chimes louder than library
    const isSouthEnd = gameState.gridY <= 200;
    const chimeProb = isSouthEnd ? 0.6 : 0.2;
    if (Math.random() < chimeProb) {
       audio.playAmbientChimes(0, 0, 0);
    }
  } else if (area === 'AdventureHouseFoyer') {
    if (Math.random() < 0.4) {
      audio.playRockingGoat(0, 0, 0);
    }
  } else if (area === 'AdventureHouseTeaRoom') {
    if (Math.random() < 0.5) {
      audio.playRockingHorse(0, 0, 0);
    }
  } else if (area === 'AdventureHouseMusicRoom') {
    audio.playPianoMusic(0, 0, 0);
  } else if (area === 'AdventureHouseTrenchHallway') {
    if (Math.random() < 0.3) {
      audio.playBulldogBark(-1, 0, 0);
    }
    if (Math.random() < 0.3) {
      audio.playYellowPoodleBark(1, 0, 0);
    }
  }
}
