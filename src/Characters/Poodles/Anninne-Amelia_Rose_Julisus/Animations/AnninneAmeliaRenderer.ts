/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: High-fidelity canvas rendering for Anninne-Amelia Rose Julisus.
 */

import { drawRiderLegs, drawRiderHands } from '../../../Ride../../Riders/Fairy-Rider/Animations/RiderRenderer';
import { DiagnosticManager } from '../../../../System/Diagnostics/DiagnosticManager';

// Fur texture random values
export const FUR_RANDOM_VALUES_AA = Array.from({ length: 150 }, () => ({
  angle: Math.random() * Math.PI * 2,
  r: 45 + Math.random() * 30,
  r2: 80 + Math.random() * 30
}));

let lastLogTime = 0;
const LOG_INTERVAL = 5000;

const drawAnninneAmeliaPaw = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  const pawGrad = ctx.createRadialGradient(x - 5, y - 5, 5, x, y, 30);
  pawGrad.addColorStop(0, "#ff7f50"); // Tan/Coral base
  pawGrad.addColorStop(1, "#ff4500");
  ctx.fillStyle = pawGrad;
  ctx.beginPath();
  ctx.arc(x, y, 30, 0, Math.PI * 2);
  ctx.fill();

  // Hint of skin shine
  ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
  ctx.beginPath();
  ctx.ellipse(x - 8, y - 8, 12, 6, -Math.PI/4, 0, Math.PI * 2);
  ctx.fill();
  
  // Dark red-orange pads underneath
  const padGrad = ctx.createRadialGradient(x, y, 2, x, y, 15);
  padGrad.addColorStop(0, "#8b0000"); // Darker core
  padGrad.addColorStop(1, "#ff4500"); // Red-orange edge
  ctx.fillStyle = padGrad;
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fill();
  
  // Rounded Toes
  ctx.fillStyle = "#ff4500";
  for(let i=0; i<3; i++) {
    ctx.beginPath();
    ctx.arc(x - 18 + i * 18, y - 18, 11, 0, Math.PI * 2); // Slightly larger for "rounded" look
    ctx.fill();
    // Toe shine
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.beginPath();
    ctx.arc(x - 20 + i * 18, y - 20, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff4500";
  }
};

export function drawAnninneAmeliaRiderView(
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
  const gallopBounce = Math.sin((gallopTime / 400) * Math.PI) * 7; // Slightly more bounce
  const leanOffset = isLeaning ? 60 : 0;
  const totalYOffset = leanOffset + gallopBounce;

  const breathing = Math.sin(time * 2.5) * 6;

  // Throttled Graphical Logging
  const now = Date.now();
  if (now - lastLogTime > LOG_INTERVAL) {
    DiagnosticManager.logGraphics('AnninneAmeliaRenderer', `Rendering Anninne-Amelia in rider view. Bounce: ${gallopBounce.toFixed(1)}, Breathing: ${breathing.toFixed(1)}`);
    lastLogTime = now;
  }
  
  // Body (56 inches wide -> ~135px radius)
  // Front Sphere
  const frontGrad = ctx.createRadialGradient(centerX - 50, bottomY - 200 + totalYOffset, 25, centerX, bottomY - 180 + totalYOffset, 180 + breathing);
  frontGrad.addColorStop(0, "#ff7f50");
  frontGrad.addColorStop(1, "#ff4500");
  ctx.fillStyle = frontGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 180 + totalYOffset, 140 + breathing * 0.5, 125 + breathing * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hint of Shine on Body
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  ctx.beginPath();
  ctx.ellipse(centerX - 60, bottomY - 220 + totalYOffset, 40, 20, -Math.PI/6, 0, Math.PI * 2);
  ctx.fill();
  
  // Back Sphere
  const backGrad = ctx.createRadialGradient(centerX - 40, bottomY - 160 + totalYOffset, 25, centerX, bottomY - 140 + totalYOffset, 170 + breathing);
  backGrad.addColorStop(0, "#ff6347");
  backGrad.addColorStop(1, "#ff4500");
  ctx.fillStyle = backGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 140 + totalYOffset, 130 + breathing * 0.4, 120 + breathing * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fur Shimmer (Red-orange)
  ctx.strokeStyle = "rgba(255, 127, 80, 0.5)";
  ctx.lineWidth = 2;
  for(let i=0; i<120; i++) {
    const { angle, r } = FUR_RANDOM_VALUES_AA[i % 150];
    const offsetY = i < 60 ? -180 : -140;
    ctx.beginPath();
    ctx.moveTo(centerX + Math.cos(angle) * r, bottomY + offsetY + totalYOffset + Math.sin(angle) * r);
    ctx.lineTo(centerX + Math.cos(angle) * (r+18), bottomY + offsetY + totalYOffset + Math.sin(angle) * (r+18));
    ctx.stroke();
  }

  // Draw Rider
  const riderY = bottomY - 250 + totalYOffset;
  const riderWidth = 85;
  const riderHeight = 110;
  const riderGrad = ctx.createLinearGradient(centerX - riderWidth/2, riderY, centerX + riderWidth/2, riderY);
  riderGrad.addColorStop(0, "#00008b");
  riderGrad.addColorStop(0.5, "#0000ff");
  riderGrad.addColorStop(1, "#00008b");
  ctx.fillStyle = riderGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, riderY, riderWidth/2, riderHeight/2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3b2219";
  ctx.beginPath();
  ctx.arc(centerX, riderY - 70, 24, 0, Math.PI * 2);
  ctx.fill();

  drawRiderLegs(ctx, centerX, bottomY, totalYOffset);

  // Head (46" wide, 43" tall)
  const headW = 100; // Scaled
  const headH = 95;
  const headY = bottomY - 380 + totalYOffset;
  
  const headGrad = ctx.createRadialGradient(centerX - 30, headY - 30, 15, centerX, headY, headW * 1.2);
  headGrad.addColorStop(0, "#ff8c00");
  headGrad.addColorStop(1, "#ff4500");
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, headY, headW, headH, 0, 0, Math.PI * 2);
  ctx.fill();

  // Long, Thick Wavy Hair (Inspired by Roxanne, but 10% thicker)
  // [CRAFTED ARTISTIC DETAIL: DO NOT ALTER WITHOUT PERMISSION]
  ctx.fillStyle = "#ff7f50"; 
  
  // Layers of thick wavy strands
  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const verticalSpread = Math.floor(i / 2);
    const wave = Math.sin(time * 2 + verticalSpread) * 8;
    
    // Carefully adjust top strands to ensure tiara visibility (horizontal opening)
    const horizontalOpening = (verticalSpread === 0) ? 20 : 0;
    const x = centerX + (side * (85 + horizontalOpening)) + wave;
    const y = headY + (verticalSpread * 35) + 5; // Slightly lower starting point
    
    // Thick, rounded wavy clumps (10% thicker than Roxanne's base)
    ctx.beginPath();
    ctx.ellipse(x, y, 77, 105, (side * Math.PI / 10) + (wave * 0.02), 0, Math.PI * 2);
    ctx.fill();
    
    // Shine highlights on hair clumps
    ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
    ctx.beginPath();
    ctx.ellipse(x - (side * 20), y - 30, 22, 44, side * Math.PI/10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff7f50";
  }

  // Blue Eyes
  ctx.fillStyle = "#0000ff";
  ctx.beginPath();
  ctx.ellipse(centerX - 35, headY - 15, 12, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(centerX + 35, headY - 15, 12, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Shiny Eye Highlights
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.beginPath();
  ctx.arc(centerX - 40, headY - 22, 6, 0, Math.PI * 2);
  ctx.arc(centerX + 30, headY - 22, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.beginPath();
  ctx.arc(centerX - 32, headY - 8, 3, 0, Math.PI * 2);
  ctx.arc(centerX + 38, headY - 8, 3, 0, Math.PI * 2);
  ctx.fill();

  // Red-orange Rounded Nose (Warm and Dry with Mirror Shine)
  const noseY = headY + 35;
  const noseGrad = ctx.createRadialGradient(centerX - 5, noseY - 4, 3, centerX, noseY, 20);
  noseGrad.addColorStop(0, "#ff6347");
  noseGrad.addColorStop(1, "#8b0000");
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, noseY, 20, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mirror Shine Highlights: Precise and Meaningful
  // Soft rounded highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.ellipse(centerX - 6, noseY - 4, 8, 4, -Math.PI / 8, 0, Math.PI * 2);
  ctx.fill();
  
  // Sharp mirror sparkle
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(centerX - 9, noseY - 6, 2, 0, Math.PI * 2);
  ctx.fill();
  
  // Lower rim light reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  ctx.ellipse(centerX + 6, noseY + 4, 4, 2, Math.PI / 6, 0, Math.PI * 2);
  ctx.fill();

  // Gold Tiara with Horizontal Diamond
  const tiaraY = headY - 110;
  const tiaraGrad = ctx.createLinearGradient(centerX - 60, tiaraY - 60, centerX + 60, tiaraY);
  tiaraGrad.addColorStop(0, "#ffd700");
  tiaraGrad.addColorStop(0.5, "#fffacd"); // LemonChiffon for bright center shine
  tiaraGrad.addColorStop(1, "#ffd700");
  ctx.fillStyle = tiaraGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - 65, tiaraY);
  ctx.lineTo(centerX, tiaraY - 70); // Slightly taller peak
  ctx.lineTo(centerX + 65, tiaraY);
  ctx.closePath();
  ctx.fill();

  // Extra Shiny Tiara Highlights
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.beginPath();
  ctx.moveTo(centerX - 12, tiaraY - 55);
  ctx.lineTo(centerX, tiaraY - 75);
  ctx.lineTo(centerX + 12, tiaraY - 55);
  ctx.fill();
  
  // Horizontal Diamond Gem
  const gemPulse = Math.sin(time * 5) * 1;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(centerX - 20 - gemPulse, tiaraY - 35);
  ctx.lineTo(centerX, tiaraY - 43);
  ctx.lineTo(centerX + 20 + gemPulse, tiaraY - 35);
  ctx.lineTo(centerX, tiaraY - 27);
  ctx.closePath();
  ctx.fill();

  // 3D Tail (Stands at a 45-degree angle)
  const tailAngle = -Math.PI / 4 + Math.sin(time * 4) * 0.1; 
  const tailX = centerX + 120;
  const tailY = bottomY - 140 + totalYOffset;
  
  ctx.strokeStyle = "#ff7f50";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(tailX + Math.cos(tailAngle) * 120, tailY + Math.sin(tailAngle) * 120);
  ctx.stroke();
  
  // Large Ball Tip (18-19" diameter -> ~45px radius)
  const ballX = tailX + Math.cos(tailAngle) * 120;
  const ballY = tailY + Math.sin(tailAngle) * 120;
  const ballGrad = ctx.createRadialGradient(ballX - 10, ballY - 10, 10, ballX, ballY, 45);
  ballGrad.addColorStop(0, "#ff8c00");
  ballGrad.addColorStop(1, "#ff4500");
  ctx.fillStyle = ballGrad;
  ctx.beginPath();
  ctx.arc(ballX, ballY, 45, 0, Math.PI * 2);
  ctx.fill();

  // Gold Collar with diamonds
  if (isGraspingCollar) {
    drawRiderHands(ctx, centerX, bottomY, totalYOffset);
    
    const collarY = bottomY - 165 + totalYOffset;
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(centerX - 80, collarY, 160, 30);
    
    // Rainbow diamonds
    for(let i=0; i<5; i++) {
        const x = centerX - 65 + i * 32;
        ctx.fillStyle = i % 2 === 0 ? "#00ff00" : "#ff0000"; // Green and Red diamonds
        ctx.beginPath();
        ctx.moveTo(x, collarY + 15);
        ctx.lineTo(x + 10, collarY + 5);
        ctx.lineTo(x + 20, collarY + 15);
        ctx.lineTo(x + 10, collarY + 25);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.5)"; // Rainbow border representation
        ctx.stroke();
    }
    
    // Horizontal Diamond-shaped Charm
    ctx.fillStyle = "#e0ffff";
    ctx.beginPath();
    ctx.moveTo(centerX - 25, collarY + 50);
    ctx.lineTo(centerX, collarY + 35);
    ctx.lineTo(centerX + 25, collarY + 50);
    ctx.lineTo(centerX, collarY + 65);
    ctx.closePath();
    ctx.fill();
    // Charm shine
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.arc(centerX - 5, collarY + 45, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const handY = bottomY - 120 + totalYOffset;
    ctx.fillStyle = "#3b2219";
    ctx.beginPath();
    ctx.arc(centerX - 60, handY, 20, 0, Math.PI * 2);
    ctx.arc(centerX + 60, handY, 20, 0, Math.PI * 2);
    ctx.fill();
  }

  drawAnninneAmeliaPaw(ctx, centerX - 120, bottomY - 25 + totalYOffset);
  drawAnninneAmeliaPaw(ctx, centerX + 120, bottomY - 25 + totalYOffset);

  ctx.restore();
}
