import { GameState, InputContext, InputHandlerResult } from '../InputTypes';

export const handleArdenDenisMovement = (ctx: InputContext): InputHandlerResult => {
  const { 
    gameState, 
    keysPressed, 
    time, 
    moveForward, 
    rotate,
    announceToScreenReader
  } = ctx;
  
  const results: InputHandlerResult = {};
  const isAdventurePathArea = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench', 'Soca_Path'].includes(gameState.area);

  const isUpArrow = keysPressed.has('ArrowUp') || keysPressed.has('KeyW');
  const isDownArrow = keysPressed.has('ArrowDown') || keysPressed.has('KeyS');
  const isLeftArrow = keysPressed.has('ArrowLeft') || keysPressed.has('KeyA');
  const isRightArrow = keysPressed.has('ArrowRight') || keysPressed.has('KeyD');

  const isTurnLeft = isLeftArrow;
  const isTurnRight = isRightArrow;

  if (isTurnLeft) {
    if (isAdventurePathArea) {
      if (time - ctx.lastRotateTime > 1000) {
        announceToScreenReader("Turning is disabled on the Adventure Path.");
        results.lastRotateTime = time;
      }
    } else {
      rotate(-1);
      results.lastMoveTime = time;
    }
  } else if (isTurnRight) {
    if (isAdventurePathArea) {
      if (time - ctx.lastRotateTime > 1000) {
        announceToScreenReader("Turning is disabled on the Adventure Path.");
        results.lastRotateTime = time;
      }
    } else {
      rotate(1);
      results.lastMoveTime = time;
    }
  } else if (isUpArrow || gameState.targetSpeed > 0) {
    moveForward();
    results.lastMoveTime = time;
  } else if (isDownArrow || gameState.targetSpeed < 0) {
    ctx.moveReverse();
    results.lastMoveTime = time;
  }

  return results;
};
