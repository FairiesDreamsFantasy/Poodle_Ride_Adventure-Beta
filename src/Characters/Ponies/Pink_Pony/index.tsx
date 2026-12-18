/**
 * PINK PONY CHARACTER
 */

export * from './General';

export function drawPony(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // Pink body
  const grad = ctx.createLinearGradient(centerX - 100, bottomY - 100, centerX + 100, bottomY - 100);
  grad.addColorStop(0, "#ffb6c1");
  grad.addColorStop(0.5, "#ffc0cb");
  grad.addColorStop(1, "#ffb6c1");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 140, 90, 0, 0, Math.PI * 2);
  ctx.fill();

  // White mane
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(centerX - 80, bottomY - 200 + totalYOffset, 50, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#ffc0cb";
  ctx.beginPath();
  ctx.ellipse(centerX - 120, bottomY - 220 + totalYOffset, 50, 40, Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  // Green eyes
  ctx.fillStyle = "#228b22";
  ctx.beginPath();
  ctx.arc(centerX - 140, bottomY - 235 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.fill();

  // Saddle 
  ctx.fillStyle = "#8b4513";
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 165 + totalYOffset, 60, 20, 0, 0, Math.PI * 2);
  ctx.fill();
}
