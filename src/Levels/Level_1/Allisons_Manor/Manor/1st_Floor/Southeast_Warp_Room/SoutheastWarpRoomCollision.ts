/**
 * handleSoutheastWarpRoomCollision
 * Handles collision logic for the Southeast Cost Warp Room.
 */
export function handleSoutheastWarpRoomCollision(
  nextX: number,
  nextY: number,
  currentDims: { width: number; height: number }
) {
  let isBlocked = false;
  let wallDesc = "";

  // Boundary checks (250x100)
  if (nextX < 0 || nextX > currentDims.width || nextY < 0 || nextY > currentDims.height) {
    isBlocked = true;
    if (nextY >= currentDims.height) {
      // North door area (x3 to x23)
      if (nextX >= 3 && nextX <= 23) {
        isBlocked = false; // Transition handled by Transitions.ts
      } else {
        wallDesc = "The North wall is made of solid white ceramic tile.";
      }
    } else if (nextY <= 0) {
      wallDesc = "The South wall shows palm trees and the horizon of the sea.";
    } else if (nextX >= currentDims.width) {
      wallDesc = "The East wall shows the horizon of the sea with docks.";
    } else if (nextX <= 0) {
      wallDesc = "The West wall is lined with palm trees.";
    }
  }

  return { isBlocked, wallDesc };
}
