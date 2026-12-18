export function drawCamreon(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  bottomY: number,
  totalYOffset: number,
  time: number,
  isLeaning: boolean,
  movementMode?: string
) {
  // Ultra-scientific scaling for Camreon the Hen
  // Body width 36", Head width 35", Head height 45"
  // Assuming 1 inch = some amount of pixels. Let's use a scale factor.
  const scale = 1.0; 
  const bodyWidth = 36 * scale;
  const headWidth = 35 * scale;
  const headHeight = 45 * scale;

  ctx.save();
  ctx.translate(centerX, bottomY + totalYOffset);

  // Leaning forward adjustment
  if (isLeaning) {
    ctx.rotate(0.2);
  }

  // Realistic head movement (bobbing)
  const bob = Math.sin(time * 10) * 5;

  // Body (Large red chicken)
  ctx.fillStyle = '#cc0000'; // Red
  ctx.beginPath();
  ctx.ellipse(0, -40, 50, 40, 0, 0, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = '#cc0000';
  ctx.fillRect(-10, -100 + bob, 20, 60);

  // Head (Red with peach highlights)
  ctx.fillStyle = '#cc0000';
  ctx.beginPath();
  ctx.ellipse(0, -110 + bob, headWidth/2, headHeight/2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Beak (Yellow)
  ctx.fillStyle = '#ffff00';
  ctx.beginPath();
  ctx.moveTo(15, -110 + bob);
  ctx.lineTo(35, -105 + bob);
  ctx.lineTo(15, -100 + bob);
  ctx.closePath();
  ctx.fill();

  // Comb (Thick orange)
  ctx.fillStyle = '#ff6600';
  ctx.beginPath();
  ctx.arc(-10, -135 + bob, 15, 0, Math.PI * 2);
  ctx.arc(0, -145 + bob, 18, 0, Math.PI * 2);
  ctx.arc(10, -135 + bob, 15, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (Green)
  ctx.fillStyle = '#00ff00';
  ctx.beginPath();
  ctx.arc(-10, -115 + bob, 5, 0, Math.PI * 2);
  ctx.arc(10, -115 + bob, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(-10, -115 + bob, 2, 0, Math.PI * 2);
  ctx.arc(10, -115 + bob, 2, 0, Math.PI * 2);
  ctx.fill();

  // Legs and Feet (Yellow)
  ctx.strokeStyle = '#ffff00';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-15, -10);
  ctx.lineTo(-15, 10);
  ctx.moveTo(15, -10);
  ctx.lineTo(15, 10);
  ctx.stroke();

  // Feet
  ctx.beginPath();
  ctx.moveTo(-15, 10);
  ctx.lineTo(-25, 15);
  ctx.moveTo(-15, 10);
  ctx.lineTo(-5, 15);
  ctx.moveTo(15, 10);
  ctx.lineTo(5, 15);
  ctx.moveTo(15, 10);
  ctx.lineTo(25, 15);
  ctx.stroke();

  // Tail (Like an animated chicken)
  ctx.fillStyle = '#cc0000';
  ctx.beginPath();
  ctx.moveTo(-45, -50);
  ctx.quadraticCurveTo(-70, -80, -50, -100);
  ctx.quadraticCurveTo(-40, -80, -35, -50);
  ctx.fill();

  ctx.restore();
}
