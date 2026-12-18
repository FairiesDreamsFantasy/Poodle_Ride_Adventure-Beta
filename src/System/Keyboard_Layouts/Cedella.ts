import { GameState, InputContext, InputHandlerResult } from '../InputTypes';

export const handleCedellaMovement = (ctx: InputContext): InputHandlerResult => {
  const { 
    gameState, 
    keysPressed, 
    time, 
    moveForward, 
    rotate,
    speak,
    announceToScreenReader
  } = ctx;
  
  const results: InputHandlerResult = {};
  const isAdventurePathArea = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench', 'Soca_Path'].includes(gameState.area);

  const isJoystickUp = keysPressed.has('Numpad8');
  const isJoystickDown = keysPressed.has('Numpad2');
  const isJoystickLeft = keysPressed.has('Numpad4');
  const isJoystickRight = keysPressed.has('Numpad6');
  const isJoystickUpLeft = keysPressed.has('Numpad7');
  const isJoystickUpRight = keysPressed.has('Numpad9');
  const isJoystickDownLeft = keysPressed.has('Numpad1');
  const isJoystickDownRight = keysPressed.has('Numpad3');

  const isUpArrow = keysPressed.has('ArrowUp');
  const isDownArrow = keysPressed.has('ArrowDown');
  const isLeftArrow = keysPressed.has('ArrowLeft');
  const isRightArrow = keysPressed.has('ArrowRight');

  let isTurnLeft = false;
  let isTurnRight = false;
  let isStrafeLeft = false;
  let isStrafeRight = false;

  if (gameState.isStrafingEnabled || gameState.playMode === 'Linear') {
    isStrafeLeft = isLeftArrow || isJoystickLeft;
    isStrafeRight = isRightArrow || isJoystickRight;
  } else {
    isTurnLeft = isLeftArrow;
    isTurnRight = isRightArrow;
  }

  if (isJoystickUpLeft) {
    const travelAngle = (gameState.rotation - 45 + 360) % 360;
    moveForward(false, undefined, travelAngle);
    results.lastMoveTime = time;
  } else if (isJoystickUpRight) {
    const travelAngle = (gameState.rotation + 45) % 360;
    moveForward(false, undefined, travelAngle);
    results.lastMoveTime = time;
  } else if (isJoystickDownLeft) {
    const travelAngle = (gameState.rotation - 135 + 360) % 360;
    moveForward(false, undefined, travelAngle);
    results.lastMoveTime = time;
  } else if (isJoystickDownRight) {
    const travelAngle = (gameState.rotation + 135) % 360;
    moveForward(false, undefined, travelAngle);
    results.lastMoveTime = time;
  } else if (isJoystickUp) {
    moveForward(false, undefined, gameState.rotation);
    results.lastMoveTime = time;
  } else if (isJoystickDown) {
    const travelAngle = (gameState.rotation + 180) % 360;
    moveForward(false, undefined, travelAngle, true);
    results.lastMoveTime = time;
  } else if (isTurnLeft && !isJoystickUpLeft && !isJoystickDownLeft) {
    if (isAdventurePathArea) {
      if (time - ctx.lastRotateTime > 1000) {
        announceToScreenReader("Turning is disabled on the Adventure Path.");
        results.lastRotateTime = time;
      }
    } else {
      rotate(-1);
      results.lastMoveTime = time;
    }
  } else if (isTurnRight && !isJoystickUpRight && !isJoystickDownRight) {
    if (isAdventurePathArea) {
      if (time - ctx.lastRotateTime > 1000) {
        announceToScreenReader("Turning is disabled on the Adventure Path.");
        results.lastRotateTime = time;
      }
    } else {
      rotate(1);
      results.lastMoveTime = time;
    }
  } else if (isStrafeLeft) {
    if (time - ctx.lastRotateTime > 1000) {
      speak("Strafing Left", 'EN_US');
      results.lastRotateTime = time;
    }
    moveForward(false, 'Left');
    results.lastMoveTime = time;
  } else if (isStrafeRight) {
    if (time - ctx.lastRotateTime > 1000) {
      speak("Strafing Right", 'EN_US');
      results.lastRotateTime = time;
    }
    moveForward(false, 'Right');
    results.lastMoveTime = time;
  } else if (isUpArrow || gameState.targetSpeed > 0) {
    moveForward();
    results.lastMoveTime = time;
  } else if (isDownArrow || gameState.targetSpeed < 0) {
    ctx.moveReverse();
    results.lastMoveTime = time;
  }

  return results;
};
