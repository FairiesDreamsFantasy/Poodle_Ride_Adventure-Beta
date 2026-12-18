/**
 * GRAY OPOSSUM ANIMATIONS
 */
export function drawOpossum(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // Grey teardrop body
  const grad = ctx.createRadialGradient(centerX, bottomY - 100 + totalYOffset, 20, centerX, bottomY - 100 + totalYOffset, 120);
  grad.addColorStop(0, "#bbbbbb");
  grad.addColorStop(1, "#888888");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 100, 80, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pointed head
  ctx.fillStyle = "#eeeeee";
  ctx.beginPath();
  ctx.moveTo(centerX - 40, bottomY - 150 + totalYOffset);
  ctx.lineTo(centerX, bottomY - 220 + totalYOffset);
  ctx.lineTo(centerX + 40, bottomY - 150 + totalYOffset);
  ctx.fill();

  // Pink nose
  ctx.fillStyle = "#ffc0cb";
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 225 + totalYOffset, 10, 0, Math.PI * 2);
  ctx.fill();

  // Beady eyes
  ctx.fillStyle = "black";
  ctx.beginPath();
  ctx.arc(centerX - 15, bottomY - 180 + totalYOffset, 5, 0, Math.PI * 2);
  ctx.arc(centerX + 15, bottomY - 180 + totalYOffset, 5, 0, Math.PI * 2);
  ctx.fill();
}
