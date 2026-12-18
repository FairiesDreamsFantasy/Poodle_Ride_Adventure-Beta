import { InputContext, InputHandlerResult } from './InputTypes';
import { handleCedellaJoystick } from './Emulated_Joystick/JoystickLogic';
import { handleCedellaMovement } from './Keyboard_Layouts/Cedella';
import { handleArdenDenisMovement } from './Keyboard_Layouts/ArdenDenis';
import { MOVE_COOLDOWN } from './Logic/GameLogic';

export const handleMovementInput = (ctx: InputContext, lastReactUpdateTime: number): InputHandlerResult => {
  const { gameState, time, keysPressed, moveForward, rotate, announceToScreenReader } = ctx;
  let finalResults: InputHandlerResult = {};

  // 1. Handle Emulated Joystick (Smooth Rotation)
  if (gameState.keyboardLayout === 'Cedella' && !gameState.isAutomated) {
    const joystickResults = handleCedellaJoystick(ctx, lastReactUpdateTime);
    finalResults = { ...finalResults, ...joystickResults };
  }

  // 2. Handle Movement Logic
  const isPony = gameState.ridingAnimal === 'Pink Pony' || gameState.ridingAnimal === 'pony' || gameState.ridingAnimal === 'Pony';
  const baseCooldown = isPony ? 500 : MOVE_COOLDOWN;
  let cooldown = baseCooldown;
  if (gameState.targetSpeed > 0) {
    cooldown = Math.max(50, baseCooldown - (gameState.targetSpeed / 300) * 200);
  } else if (gameState.targetSpeed < 0) {
    cooldown = Math.min(600, baseCooldown + (Math.abs(gameState.targetSpeed) / 150) * 250);
  }

  if (time - ctx.lastMoveTime > cooldown && !gameState.isAutomated) {
    let movementResults: InputHandlerResult = {};
    
    if (gameState.keyboardLayout === 'Cedella') {
      movementResults = handleCedellaMovement(ctx);
    } else if (gameState.keyboardLayout === 'Arden Denis') {
      movementResults = handleArdenDenisMovement(ctx);
    } else {
      // Default / Standard Layout
      const isUpArrow = keysPressed.has('ArrowUp');
      const isDownArrow = keysPressed.has('ArrowDown');
      const isLeftArrow = keysPressed.has('ArrowLeft');
      const isRightArrow = keysPressed.has('ArrowRight');
      
      const isAdventurePathArea = ['AdventurePath', 'HedgePath', 'RastafariCave', 'Overpass', 'Suburb', 'OpenTrench', 'Soca_Path'].includes(gameState.area);

      if (isLeftArrow) {
        if (isAdventurePathArea) {
          if (time - ctx.lastRotateTime > 1000) {
            announceToScreenReader("Turning is disabled on the Adventure Path.");
            movementResults.lastRotateTime = time;
          }
        } else {
          rotate(-1);
          movementResults.lastMoveTime = time;
        }
      } else if (isRightArrow) {
        if (isAdventurePathArea) {
          if (time - ctx.lastRotateTime > 1000) {
            announceToScreenReader("Turning is disabled on the Adventure Path.");
            movementResults.lastRotateTime = time;
          }
        } else {
          rotate(1);
          movementResults.lastMoveTime = time;
        }
      } else if (isUpArrow || gameState.targetSpeed > 0) {
        moveForward();
        movementResults.lastMoveTime = time;
      } else if (isDownArrow || gameState.targetSpeed < 0) {
        ctx.moveReverse();
        movementResults.lastMoveTime = time;
      }
    }
    
    finalResults = { ...finalResults, ...movementResults };
  }

  return finalResults;
};
