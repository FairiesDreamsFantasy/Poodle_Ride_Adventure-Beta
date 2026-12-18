/**
 * WHITE RABBIT ANIMATIONS
 */
export function drawRabbit(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // White spherical body
  const grad = ctx.createRadialGradient(centerX, bottomY - 100 + totalYOffset, 20, centerX, bottomY - 100 + totalYOffset, 100);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(1, "#f0f0f0");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 100 + totalYOffset, 90, 0, Math.PI * 2);
  ctx.fill();

  // Upright ears
  ctx.fillStyle = "#ffffff";
  const earSway = Math.sin(time * 3) * 0.1;
  ctx.beginPath();
  ctx.ellipse(centerX - 30, bottomY - 220 + totalYOffset, 15, 60, earSway, 0, Math.PI * 2);
  ctx.ellipse(centerX + 30, bottomY - 220 + totalYOffset, 15, 60, -earSway, 0, Math.PI * 2);
  ctx.fill();

  // Pink inner ears
  ctx.fillStyle = "#ffdae0";
  ctx.beginPath();
  ctx.ellipse(centerX - 30, bottomY - 220 + totalYOffset, 8, 45, earSway, 0, Math.PI * 2);
  ctx.ellipse(centerX + 30, bottomY - 220 + totalYOffset, 8, 45, -earSway, 0, Math.PI * 2);
  ctx.fill();

  // Pink nose
  ctx.fillStyle = "#ffc0cb";
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 175 + totalYOffset, 8, 0, Math.PI * 2);
  ctx.fill();

  // Blue eyes
  ctx.fillStyle = "#4169e1";
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 185 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 185 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.fill();
}
