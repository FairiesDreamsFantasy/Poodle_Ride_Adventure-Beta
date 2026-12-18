import { Animal } from '../../Logic/Core/Types/Animals';

/**
 * Welcome and introductory messages for Poodle Ride Adventure.
 * Part of the "W" section of the modular Imports library.
 */

export function getWelcomeMessage(riderName: string, animal: Animal) {
  const instructions = "Use the arrow keys to move. The 'UP' key goes forward, the 'Left' and 'Right' keys are used for turning left or right, and the 'Down' key is used to go reverse. Your space bar is used for jumping. Press 'S' to hear her elegant bark, 'H' to confirm your love, 'P' to pet her, 'L' to lean, and 'C' to grasp her collar.";
  
  const displayName = riderName === 'Fairy-Rider' ? 'the Fairy-Rider' : riderName;
  
  return `Welcome to the Beta Edition of Poodle Ride Adventure! You are ${displayName}, riding your partner ${animal.name}. You are in a grand foyer with 45-foot ceilings and pink and white checked ceramic flooring. ${animal.description} Your legs are molded into her fur, creating a fused appearance as you ride her with the power of science! She is designed only for riding and opposes Babylon. ${instructions}`;
}
