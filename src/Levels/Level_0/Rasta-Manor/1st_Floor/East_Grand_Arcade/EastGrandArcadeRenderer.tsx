import { GameState } from '../../../../../System/Logic/Engine/GameLogic';

/**
 * Renders the East Grand Arcade.
 * A grand indoor walkway featuring marble floors and high arched ceilings.
 */
export function drawEastGrandArcade(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  // Clear background
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, width, height);

  // Draw marble floor
  ctx.fillStyle = '#222';
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(0, (i * height / 10) + (time % 1000 / 10), width, 2);
  }

  // Draw Archways (Perspective placeholders)
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width * 0.2, height);
  ctx.quadraticCurveTo(width * 0.5, height * 0.1, width * 0.8, height);
  ctx.stroke();

  // Overlay labels for clarity during development
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.font = '20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('EAST GRAND ARCADE', width / 2, height / 2);
}
