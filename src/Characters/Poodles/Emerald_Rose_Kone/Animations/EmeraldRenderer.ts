/**
 * EMERALD RENDERER
 * Centralized canvas rendering logic for Emerald Rose Kone.
 */

import { drawRiderLegs, drawRiderHands } from '../../../Ride../../Riders/Fairy-Rider/Animations/RiderRenderer';

// Fur texture random values for Emerald
export const FUR_RANDOM_VALUES_EMERALD = Array.from({ length: 150 }, () => ({
  angle: Math.random() * Math.PI * 2,
  r: 45 + Math.random() * 30,
  r2: 80 + Math.random() * 30
}));

const drawEmeraldPaw = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  // Olive-tan skin of rounded paw base
  const pawGrad = ctx.createRadialGradient(x - 5, y - 5, 5, x, y, 30);
  pawGrad.addColorStop(0, "#a8c090"); // Olive tan light
  pawGrad.addColorStop(1, "#869c70"); // Olive tan base
  ctx.fillStyle = pawGrad;
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.fill();

  // Hint of skin shine
  ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
  ctx.beginPath();
  ctx.ellipse(x - 8, y - 8, 12, 6, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();
  
  // Dark-green pads underneath
  const padGrad = ctx.createRadialGradient(x, y, 2, x, y, 15);
  padGrad.addColorStop(0, "#002d15"); // Deep forest green core
  padGrad.addColorStop(1, "#004b23"); // Dark-green pads edge
  ctx.fillStyle = padGrad;
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fill();
  
  // Rounded Toes (Dark-green elements)
  ctx.fillStyle = "#004b23";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x - 18 + i * 18, y - 18, 11, 0, Math.PI * 2);
    ctx.fill();
    // Toe shine
    ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
    ctx.beginPath();
    ctx.arc(x - 20 + i * 18, y - 20, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#004b23";
  }
};

export function drawEmeraldRiderView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  isGraspingCollar: boolean,
  time: number
) {
  const centerX = width / 2;
  const bottomY = height - 50;
  
  ctx.save();
  
  const gallopTime = (time * 1000) % 400;
  const gallopBounce = Math.sin((gallopTime / 400) * Math.PI) * 7;
  const leanOffset = isLeaning ? 60 : 0;
  const totalYOffset = leanOffset + gallopBounce;

  const breathing = Math.sin(time * 2.5) * 6;

  // Green fur body (42 inches body width -> ~105px radius)
  // Front Sphere (Beautiful Emerald Greens)
  const frontGrad = ctx.createRadialGradient(centerX - 50, bottomY - 200 + totalYOffset, 25, centerX, bottomY - 180 + totalYOffset, 180 + breathing);
  frontGrad.addColorStop(0, "#50c878"); // Emerald
  frontGrad.addColorStop(1, "#2e8b57"); // SeaGreen / Forest Green
  ctx.fillStyle = frontGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 180 + totalYOffset, 125 + breathing * 0.5, 115 + breathing * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hint of Shine on Body
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.beginPath();
  ctx.ellipse(centerX - 60, bottomY - 220 + totalYOffset, 40, 20, -Math.PI / 6, 0, Math.PI * 2);
  ctx.fill();
  
  // Back Sphere
  const backGrad = ctx.createRadialGradient(centerX - 40, bottomY - 160 + totalYOffset, 25, centerX, bottomY - 140 + totalYOffset, 170 + breathing);
  backGrad.addColorStop(0, "#40b368");
  backGrad.addColorStop(1, "#228b22");
  ctx.fillStyle = backGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 140 + totalYOffset, 115 + breathing * 0.4, 110 + breathing * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Green Fur Shimmer
  ctx.strokeStyle = "rgba(144, 238, 144, 0.45)"; // Light green glow
  ctx.lineWidth = 2;
  for (let i = 0; i < 110; i++) {
    const { angle, r } = FUR_RANDOM_VALUES_EMERALD[i % 150];
    const offsetY = i < 55 ? -180 : -140;
    ctx.beginPath();
    ctx.moveTo(centerX + Math.cos(angle) * r, bottomY + offsetY + totalYOffset + Math.sin(angle) * r);
    ctx.lineTo(centerX + Math.cos(angle) * (r + 18), bottomY + offsetY + totalYOffset + Math.sin(angle) * (r + 18));
    ctx.stroke();
  }

  // Draw Rider (Philip or Fairy-Rider)
  const riderY = bottomY - 250 + totalYOffset;
  const riderWidth = 85;
  const riderHeight = 110;
  const riderGrad = ctx.createLinearGradient(centerX - riderWidth / 2, riderY, centerX + riderWidth / 2, riderY);
  riderGrad.addColorStop(0, "#00008b");
  riderGrad.addColorStop(0.5, "#0000ff");
  riderGrad.addColorStop(1, "#00008b");
  ctx.fillStyle = riderGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, riderY, riderWidth / 2, riderHeight / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3b2219"; // Face of Rider
  ctx.beginPath();
  ctx.arc(centerX, riderY - 70, 24, 0, Math.PI * 2);
  ctx.fill();

  drawRiderLegs(ctx, centerX, bottomY, totalYOffset);

  // Head (36" head width -> ~45px radius. Let's base her head dimensions elegantly)
  // Head Y height is majestic and perched up. Height conversion: 337 inches head height!
  // To avoid overflowing off-screen entirely but maintaining a proud and very tall neck, her head sits nicely at a high altitude on an elegant towering neck.
  const headW = 90; // 36 inches / 2 * 5
  const headH = 85;
  const headY = bottomY - 390 + totalYOffset;
  
  // Towering tan skin neck of olive-green hue
  ctx.fillStyle = "#9caf7c"; // Olived tan skin color
  ctx.beginPath();
  ctx.moveTo(centerX - 35, bottomY - 180 + totalYOffset);
  ctx.quadraticCurveTo(centerX - 25, headY + 50, centerX - headW + 20, headY);
  ctx.lineTo(centerX + headW - 20, headY);
  ctx.quadraticCurveTo(centerX + 25, headY + 50, centerX + 35, bottomY - 180 + totalYOffset);
  ctx.fill();

  // Head Shape (Olive-green tan complexion)
  const headGrad = ctx.createRadialGradient(centerX - 30, headY - 30, 15, centerX, headY, headW * 1.2);
  headGrad.addColorStop(0, "#b4c99c"); // Highlight olive tan
  headGrad.addColorStop(1, "#9caf7c"); // Base olive tan
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, headY, headW, headH, 0, 0, Math.PI * 2);
  ctx.fill();

  // Thick, long, and elegant green hair (No tiara included)
  ctx.fillStyle = "#50c878"; // Thick long green hair
  for (let i = 0; i < 16; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const verticalSpread = Math.floor(i / 2);
    const wave = Math.sin(time * 2 + verticalSpread) * 8;
    
    const x = centerX + (side * 85) + wave;
    const y = headY + (verticalSpread * 32) - 10;
    
    // Hair strand clumps
    ctx.beginPath();
    ctx.ellipse(x, y, 75, 100, (side * Math.PI / 10) + (wave * 0.02), 0, Math.PI * 2);
    ctx.fill();
    
    // Shimmer on green hair strands
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.beginPath();
    ctx.ellipse(x - (side * 20), y - 30, 20, 40, side * Math.PI / 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#50c878";
  }

  // Visible ears: Long elegant green ear lobes descending nicely underneath the hair
  for (let side of [-1, 1]) {
    ctx.fillStyle = "#2e8b57"; // Deep forest green ears
    ctx.beginPath();
    ctx.ellipse(centerX + (side * 80), headY + 40, 25, 60, side * Math.PI / 12, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = "#9caf7c"; // Olive tan ear inner detail
    ctx.beginPath();
    ctx.ellipse(centerX + (side * 78), headY + 40, 12, 40, side * Math.PI / 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Light Green Eyes
  ctx.fillStyle = "#7cfc00"; // Lawn green / bright light-green eyes
  ctx.beginPath();
  ctx.ellipse(centerX - 35, headY - 15, 12, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(centerX + 35, headY - 15, 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Shiny Eye Highlights
  ctx.fillStyle = "#000000"; // Pupils
  ctx.beginPath();
  ctx.ellipse(centerX - 35, headY - 15, 6, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(centerX + 35, headY - 15, 6, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.arc(centerX - 38, headY - 20, 5, 0, Math.PI * 2);
  ctx.arc(centerX + 32, headY - 20, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.beginPath();
  ctx.arc(centerX - 32, headY - 10, 3, 0, Math.PI * 2);
  ctx.arc(centerX + 38, headY - 10, 3, 0, Math.PI * 2);
  ctx.fill();

  // Shiny dark-green round button nose (no nostrils)
  const noseY = headY + 35;
  const noseGrad = ctx.createRadialGradient(centerX - 5, noseY - 4, 3, centerX, noseY, 20);
  noseGrad.addColorStop(0, "#006400"); // DarkGreen
  noseGrad.addColorStop(1, "#002300"); // Deepest green
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, noseY, 20, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mirror Shine on Green Button Nose
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(centerX - 6, noseY - 4, 8, 4, -Math.PI / 8, 0, Math.PI * 2);
  ctx.fill();
  
  // Sharp mirror sparkle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.arc(centerX - 9, noseY - 6, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Gold Collar with horizontal red diamonds and circular charm
  // Sized perfectly. Width: 42 inches body width, isGraspingCollar updates hands.
  if (isGraspingCollar) {
    drawRiderHands(ctx, centerX, bottomY, totalYOffset);
    
    const collarY = bottomY - 165 + totalYOffset;
    ctx.fillStyle = "#ffd700"; // Gold Collar
    ctx.fillRect(centerX - 80, collarY, 160, 30);
    
    // Horizontal red diamonds
    for (let i = 0; i < 5; i++) {
      const x = centerX - 65 + i * 32;
      ctx.fillStyle = "#ff0000"; // Horizontal red diamonds
      ctx.beginPath();
      ctx.moveTo(x, collarY + 15);
      ctx.lineTo(x + 12, collarY + 8);
      ctx.lineTo(x + 24, collarY + 15);
      ctx.lineTo(x + 12, collarY + 22);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.15)";
      ctx.stroke();
    }
    
    // Circular Charm hanging from it
    ctx.fillStyle = "#ffd700"; // Gold circular charm
    ctx.beginPath();
    ctx.arc(centerX, collarY + 45, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#b8860b";
    ctx.stroke();

    // Red gem center spark inside gold circular charm
    ctx.fillStyle = "#ff3333";
    ctx.beginPath();
    ctx.arc(centerX, collarY + 45, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Return hands to default position
    const handY = bottomY - 120 + totalYOffset;
    ctx.fillStyle = "#3b2219";
    ctx.beginPath();
    ctx.arc(centerX - 60, handY, 20, 0, Math.PI * 2);
    ctx.arc(centerX + 60, handY, 20, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tail standing at elegant angle with a cozy green furry ball tip/pompom
  const tailAngle = -Math.PI / 4 + Math.sin(time * 4) * 0.1; 
  const tailX = centerX + 110;
  const tailY = bottomY - 140 + totalYOffset;
  
  ctx.strokeStyle = "#228b22"; // Green tail base
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(tailX + Math.cos(tailAngle) * 120, tailY + Math.sin(tailAngle) * 120);
  ctx.stroke();
  
  // Large Ball Tip
  const ballX = tailX + Math.cos(tailAngle) * 120;
  const ballY = tailY + Math.sin(tailAngle) * 120;
  const ballGrad = ctx.createRadialGradient(ballX - 10, ballY - 10, 10, ballX, ballY, 45);
  ballGrad.addColorStop(0, "#50c878");
  ballGrad.addColorStop(1, "#2e8b57");
  ctx.fillStyle = ballGrad;
  ctx.beginPath();
  ctx.arc(ballX, ballY, 45, 0, Math.PI * 2);
  ctx.fill();

  // Draw two sturdy rounded paws with dark-green pads
  drawEmeraldPaw(ctx, centerX - 120, bottomY - 25 + totalYOffset);
  drawEmeraldPaw(ctx, centerX + 120, bottomY - 25 + totalYOffset);

  ctx.restore();
}
