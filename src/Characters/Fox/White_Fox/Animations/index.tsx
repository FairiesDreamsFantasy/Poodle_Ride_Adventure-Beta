/**
 * WHITE FOX ANIMATIONS
 */
export function drawFox(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // Butterfly Wings
  const wingWave = Math.sin(time * 5) * 0.2;
  const wingGrad = ctx.createRadialGradient(centerX, bottomY - 150 + totalYOffset, 20, centerX, bottomY - 150 + totalYOffset, 250);
  wingGrad.addColorStop(0, "#ff00ff");
  wingGrad.addColorStop(0.5, "#4b0082");
  wingGrad.addColorStop(1, "#0000ff");
  ctx.fillStyle = wingGrad;
  
  ctx.beginPath();
  ctx.ellipse(centerX - 120, bottomY - 180 + totalYOffset, 150, 220, Math.PI/6 + wingWave, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.beginPath();
  ctx.ellipse(centerX + 120, bottomY - 180 + totalYOffset, 150, 220, -Math.PI/6 - wingWave, 0, Math.PI * 2);
  ctx.fill();

  // White Body
  ctx.fillStyle = "#fdf5e6";
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 100, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // Peach skin
  ctx.fillStyle = "#ffdab9";
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 240 + totalYOffset, 60, 0, Math.PI * 2);
  ctx.fill();

  // Pinkish red side puffs
  ctx.fillStyle = "#ff4d4d";
  ctx.beginPath();
  ctx.arc(centerX - 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.arc(centerX + 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  const noseGrad = ctx.createRadialGradient(centerX - 2, bottomY - 212 + totalYOffset, 2, centerX, bottomY - 210 + totalYOffset, 12);
  noseGrad.addColorStop(0, "#ffc0cb");
  noseGrad.addColorStop(1, "#ff69b4");
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 210 + totalYOffset, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 250 + totalYOffset, 12, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 250 + totalYOffset, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "blue";
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 250 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 250 + totalYOffset, 6, 0, Math.PI * 2);
  ctx.fill();
}
