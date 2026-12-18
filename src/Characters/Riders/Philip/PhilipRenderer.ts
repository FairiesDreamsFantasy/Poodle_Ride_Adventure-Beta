/**
 * PHILIP RENDERER
 * Specialized rendering for Philip (the alternate rider).
 */

export function drawPhilipLegs(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  leanOffset: number
) {
  // Philip wears a green onesie
  const legGrad = ctx.createLinearGradient(centerX - 80, bottomY - 140 + leanOffset, centerX - 20, bottomY - 20 + leanOffset);
  legGrad.addColorStop(0, "#006400"); // Dark Green
  legGrad.addColorStop(1, "#004d00");
  ctx.fillStyle = legGrad;
  
  // Left leg
  ctx.beginPath();
  ctx.ellipse(centerX - 50, bottomY - 80 + leanOffset, 30, 60, Math.PI / 8, 0, Math.PI * 2);
  ctx.fill();
  
  // Right leg
  ctx.beginPath();
  ctx.ellipse(centerX + 50, bottomY - 80 + leanOffset, 30, 60, -Math.PI / 8, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPhilipHands(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  leanOffset: number
) {
  // Philip has tan skin tone
  const handGrad = ctx.createRadialGradient(centerX - 85, bottomY - 135 + leanOffset, 5, centerX - 80, bottomY - 130 + leanOffset, 22);
  handGrad.addColorStop(0, "#d2b48c"); // Tan
  handGrad.addColorStop(1, "#c19a6b");
  ctx.fillStyle = handGrad;
  
  // Left hand
  ctx.beginPath();
  ctx.arc(centerX - 80, bottomY - 130 + leanOffset, 22, 0, Math.PI * 2);
  ctx.fill();
  
  // Right hand
  ctx.beginPath();
  ctx.arc(centerX + 80, bottomY - 130 + leanOffset, 22, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPhilipPOV(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  isGraspingCollar: boolean
) {
  const handY = isGraspingCollar ? centerY - 100 : centerY + 50;
  
  // Tan skin hands
  const handGrad = ctx.createRadialGradient(centerX - 90, handY + 20, 5, centerX - 87, handY + 25, 30);
  handGrad.addColorStop(0, "#d2b48c");
  handGrad.addColorStop(1, "#c19a6b");
  ctx.fillStyle = handGrad;
  ctx.fillRect(centerX - 110, handY, 45, 110);
  ctx.fillRect(centerX + 65, handY, 45, 110);
  
  // Green onesie sleeves
  const sleeveGrad = ctx.createLinearGradient(centerX - 120, handY + 50, centerX - 55, handY + 50);
  sleeveGrad.addColorStop(0, "#006400");
  sleeveGrad.addColorStop(0.5, "#008000");
  sleeveGrad.addColorStop(1, "#006400");
  ctx.fillStyle = sleeveGrad;
  ctx.fillRect(centerX - 120, handY + 50, 65, 160);
  ctx.fillRect(centerX + 55, handY + 50, 65, 160);
}
