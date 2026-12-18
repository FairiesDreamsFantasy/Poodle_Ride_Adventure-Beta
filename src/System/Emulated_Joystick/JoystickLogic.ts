import { GameState, InputContext, InputHandlerResult } from '../InputTypes';

export const handleCedellaJoystick = (ctx: InputContext, lastReactUpdateTime: number): InputHandlerResult => {
  const { 
    gameState, 
    keysPressed, 
    time, 
    lastJoystickRotationTime, 
    lastAnnouncedJoystickAngle, 
    audio, 
    speak, 
    announceToScreenReader,
    setGameState 
  } = ctx;

  const isAdventurePathArea = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench', 'Soca_Path'].includes(gameState.area);
  const isJoystickLeft = keysPressed.has('Numpad4');
  const isJoystickRight = keysPressed.has('Numpad6');
  
  const results: InputHandlerResult = {};

  if ((isJoystickLeft || isJoystickRight) && !gameState.isStrafingEnabled) {
    if (isAdventurePathArea) {
      if (time - ctx.lastRotateTime > 1000) {
        announceToScreenReader("Turning is disabled on the Adventure Path.");
        results.lastRotateTime = time;
      }
    } else {
      const isShift = keysPressed.has('ShiftLeft') || keysPressed.has('ShiftRight');
      const baseRotationSpeed = 180;
      const rotationSpeed = isShift ? baseRotationSpeed / 4 : baseRotationSpeed; // 4x slower if shift is held
      const dt = lastJoystickRotationTime ? Math.min(0.1, (time - lastJoystickRotationTime) / 1000) : 0.016;
      results.lastJoystickRotationTime = time;
      
      let rotationDelta = 0;
      if (isJoystickLeft) rotationDelta -= rotationSpeed * dt;
      if (isJoystickRight) rotationDelta += rotationSpeed * dt;

      if (rotationDelta !== 0) {
        const oldRotation = gameState.rotation;
        const newRotation = (oldRotation + rotationDelta + 360) % 360;
        
        // Tick Sound Logic
        const oldInt = Math.floor(oldRotation);
        const newInt = Math.floor(newRotation);
        if (oldInt !== newInt) {
          const isMajor = newInt % 15 === 0;
          audio.playRotationTick(isMajor);
        }

        const points: { angle: number }[] = [
          { angle: 0 }, { angle: 45 }, { angle: 90 },
          { angle: 135 }, { angle: 180 }, { angle: 225 },
          { angle: 270 }, { angle: 315 }, { angle: 360 }
        ];

        const match = points.find(p => Math.abs(newRotation - p.angle) < 2.5);
        if (match) {
          const announcedAngle = lastAnnouncedJoystickAngle;
          const normalizedAngle = match.angle === 360 ? 0 : match.angle;
          if (announcedAngle !== normalizedAngle) {
            const msg = `${normalizedAngle} degrees`;
            speak(msg, 'EN_US');
            announceToScreenReader(msg);
            results.lastAnnouncedJoystickAngle = normalizedAngle;
          }
        }

        gameState.rotation = newRotation;
        if (time - lastReactUpdateTime > 33) {
          setGameState(prev => ({ ...prev, rotation: newRotation }));
          results.lastReactUpdateTime = time;
        }
      }
    }
  } else {
    results.lastJoystickRotationTime = time;
  }

  return results;
};
