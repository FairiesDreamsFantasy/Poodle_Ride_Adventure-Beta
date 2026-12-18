import { GameState } from '../../../../System/Logic/Core/Types';

export function drawAllisonsManorPorch(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  // Draw vast white porch
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Draw hexagonal brick path at the center South
  ctx.fillStyle = '#8B4513'; // SaddleBrown
  const pathWidth = width * 0.2;
  ctx.fillRect((width - pathWidth) / 2, height - 50, pathWidth, 50);

  // Draw ornate gate at the South edge
  ctx.strokeStyle = '#FFD700'; // Gold (Brass)
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, height - 5);
  ctx.lineTo(width, height - 5);
  ctx.stroke();

  // Draw some flowers/vines on the gate
  ctx.fillStyle = '#FF0000'; // Red
  ctx.fillRect(width / 2 - 10, height - 15, 20, 10);
  ctx.fillStyle = '#FFFF00'; // Yellow
  ctx.beginPath();
  ctx.arc(width / 2, height - 10, 5, 0, Math.PI * 2);
  ctx.fill();
}
