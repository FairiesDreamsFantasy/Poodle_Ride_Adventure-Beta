/**
 * [PROTECTED CRAFT]
 * This logic is a finalized masterpiece and part of the core artistic integrity of Poodle Ride Adventure.
 * DO NOT prune, simplify, delete, or modify its core logic, timings, or artistic properties.
 * Focus: High-fidelity canvas rendering for Abigay Rose Kone.
 */

import { drawRiderLegs, drawRiderHands } from '../../../Ride../../Riders/Fairy-Rider/Animations/RiderRenderer';
import { DiagnosticManager } from '../../../../System/Diagnostics/DiagnosticManager';

let lastLogTime = 0;
const LOG_INTERVAL = 5000;

// Pre-calculate random values for fur texture to save memory
export const FUR_RANDOM_VALUES = Array.from({ length: 100 }, () => ({
  angle: Math.random() * Math.PI * 2,
  r: 40 + Math.random() * 25,
  r2: 70 + Math.random() * 25
}));

// Paws at the bottom corners (Shaded)
const drawPaw = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
  const pawGrad = ctx.createRadialGradient(x - 5, y - 5, 5, x, y, 25);
  pawGrad.addColorStop(0, "#ffffff");
  pawGrad.addColorStop(1, "#dcdcdc");
  ctx.fillStyle = pawGrad;
  ctx.beginPath();
  ctx.arc(x, y, 25, 0, Math.PI * 2);
  ctx.fill();
  // Pink pads (Shaded)
  const padGrad = ctx.createRadialGradient(x, y, 2, x, y, 12);
  padGrad.addColorStop(0, "#ffc0cb");
  padGrad.addColorStop(1, "#ffb6c1");
  ctx.fillStyle = padGrad;
  ctx.beginPath();
  ctx.arc(x, y, 12, 0, Math.PI * 2);
  ctx.fill();
  // Toes (Shaded)
  ctx.fillStyle = "#ffffff";
  for(let i=0; i<3; i++) {
    ctx.beginPath();
    ctx.arc(x - 15 + i * 15, y - 15, 8, 0, Math.PI * 2);
    ctx.fill();
  }
};

/**
 * Renders the Poodle from a 3rd-person perspective (Rider View)
 * This is the core landing page graphic.
 */
export function drawPoodleRiderView(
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
  
  // Iconic 1-2-3 Gallop Rhythm Bounce (Subtle idle movement)
  const gallopTime = (time * 1000) % 400;
  const gallopBounce = Math.sin((gallopTime / 400) * Math.PI) * 5;
  const leanOffset = isLeaning ? 50 : 0;
  const totalYOffset = leanOffset + gallopBounce;
  
  // Throttled Graphical Logging
  const now = Date.now();
  if (now - lastLogTime > LOG_INTERVAL) {
    DiagnosticManager.logGraphics('PoodleRenderer (RiderView)', `Rendering Abigay Rider View. Bounce: ${gallopBounce.toFixed(1)}, Lean: ${isLeaning}`);
    lastLogTime = now;
  }

  // Poodle Body (Two spheres connected by fur - 3D Shaded)
  const breathing = Math.sin(time * 3) * 5;
  
  // Front Sphere (Shoulder height is 6ft)
  const frontGrad = ctx.createRadialGradient(centerX - 40, bottomY - 180 + totalYOffset, 20, centerX, bottomY - 160 + totalYOffset, 150 + breathing);
  frontGrad.addColorStop(0, "#ffffff");
  frontGrad.addColorStop(1, "#e0e0e0");
  ctx.fillStyle = frontGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 160 + totalYOffset, 120 + breathing * 0.5, 110 + breathing * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Back Sphere (Connected by thick fur)
  const backGrad = ctx.createRadialGradient(centerX - 30, bottomY - 140 + totalYOffset, 20, centerX, bottomY - 120 + totalYOffset, 140 + breathing);
  backGrad.addColorStop(0, "#ffffff");
  backGrad.addColorStop(1, "#d0d0d0");
  ctx.fillStyle = backGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 120 + totalYOffset, 110 + breathing * 0.4, 100 + breathing * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fur Shimmer (Subtle 3D highlights)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1.5;
  for(let i=0; i<80; i++) {
    const { angle, r } = FUR_RANDOM_VALUES[i % 100];
    const offsetY = i < 40 ? -160 : -120;
    ctx.beginPath();
    ctx.moveTo(centerX + Math.cos(angle) * r, bottomY + offsetY + totalYOffset + Math.sin(angle) * r);
    ctx.lineTo(centerX + Math.cos(angle) * (r+15), bottomY + offsetY + totalYOffset + Math.sin(angle) * (r+15));
    ctx.stroke();
  }

  // --- Draw Rider (Back View) ---
  // Scaled for a 5'4" person (64 inches) relative to the 10ft (120 inches) poodle
  // Rider's back in blue onesie (Shaded for 3D volume)
  const riderY = bottomY - 220 + totalYOffset;
  const riderWidth = 80;
  const riderHeight = 100;
  const riderGrad = ctx.createLinearGradient(centerX - riderWidth/2, riderY, centerX + riderWidth/2, riderY);
  riderGrad.addColorStop(0, "#00008b");
  riderGrad.addColorStop(0.5, "#0000ff");
  riderGrad.addColorStop(1, "#00008b");
  ctx.fillStyle = riderGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, riderY, riderWidth/2, riderHeight/2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rider's Head (Back view)
  ctx.fillStyle = "#3b2219"; // Darker skin tone as specified
  ctx.beginPath();
  ctx.arc(centerX, riderY - 65, 22, 0, Math.PI * 2);
  ctx.fill();

  // Rider's legs fused into fur (Shaded)
  drawRiderLegs(ctx, centerX, bottomY, totalYOffset);

  // --- Poodle Head (3D Shaded - Iconic Larger Head) ---
  const headScale = 1.25; // 25% larger as specified
  const headY = bottomY - 340 + totalYOffset;
  const headRadius = 75 * headScale;
  const headGrad = ctx.createRadialGradient(centerX - 20 * headScale, headY - 20 * headScale, 10 * headScale, centerX, headY, headRadius);
  headGrad.addColorStop(0, "#ffffff");
  headGrad.addColorStop(1, "#f0f0f0");
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(centerX, headY, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // Ears/Hair (Thickened significantly)
  const earSway = Math.sin(time * 2) * 0.05;
  const earWidth = 45 * headScale;
  const earHeight = 100 * headScale;
  
  // Left Ear
  ctx.fillStyle = "#f5f5f5";
  ctx.beginPath();
  ctx.ellipse(centerX - 80 * headScale, headY + 20, earWidth, earHeight, Math.PI / 12 + earSway, 0, Math.PI * 2);
  ctx.fill();
  
  // Right Ear
  ctx.beginPath();
  ctx.ellipse(centerX + 80 * headScale, headY + 20, earWidth, earHeight, -Math.PI / 12 - earSway, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (Shiny blue eyes)
  ctx.fillStyle = "#0000ff";
  ctx.beginPath();
  ctx.ellipse(centerX - 25 * headScale, headY - 10, 8 * headScale, 10 * headScale, 0, 0, Math.PI * 2);
  ctx.ellipse(centerX + 25 * headScale, headY - 10, 8 * headScale, 10 * headScale, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Eye highlights
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(centerX - 28 * headScale, headY - 13, 3 * headScale, 0, Math.PI * 2);
  ctx.arc(centerX + 22 * headScale, headY - 13, 3 * headScale, 0, Math.PI * 2);
  ctx.fill();

  // Pink button nose (Enhanced 3D Rounded Form - Warm and Dry with Mirror Shine)
  const noseY = headY + 25;
  const noseWidth = 14 * headScale;
  const noseHeight = 9 * headScale;
  const noseGrad = ctx.createRadialGradient(centerX - 3 * headScale, noseY - 2 * headScale, 2 * headScale, centerX, noseY, noseWidth);
  noseGrad.addColorStop(0, "#ffc0cb");
  noseGrad.addColorStop(0.7, "#ffb6c1");
  noseGrad.addColorStop(1, "#ff69b4");
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, noseY, noseWidth, noseHeight, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nose Highlights: Meaningful Mirror Shine (Subtle and sharp)
  // Soft rounded highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.ellipse(centerX - 5 * headScale, noseY - 3 * headScale, 6 * headScale, 3 * headScale, -Math.PI / 6, 0, Math.PI * 2);
  ctx.fill();
  
  // Mirror-like crisp sparkle (The "Masterpiece" touch)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.arc(centerX - 7 * headScale, noseY - 4 * headScale, 1.5 * headScale, 0, Math.PI * 2);
  ctx.fill();
  
  // Secondary subtle lower reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.beginPath();
  ctx.ellipse(centerX + 4 * headScale, noseY + 2 * headScale, 3 * headScale, 1.5 * headScale, Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  // --- Shiny 3D Tiara (Reaching 10 feet total height) ---
  const tiaraWidth = 55 * headScale;
  const tiaraY = headY - 90;
  const tiaraGrad = ctx.createLinearGradient(centerX - tiaraWidth, tiaraY - 50, centerX + tiaraWidth, tiaraY);
  tiaraGrad.addColorStop(0, "#ff1493");
  tiaraGrad.addColorStop(0.5, "#ff69b4");
  tiaraGrad.addColorStop(1, "#ff1493");
  ctx.fillStyle = tiaraGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - tiaraWidth, tiaraY);
  ctx.lineTo(centerX, tiaraY - 50);
  ctx.lineTo(centerX + tiaraWidth, tiaraY);
  ctx.closePath();
  ctx.fill();
  
  // Heart Gem (4 inches wide, pulsing)
  const gemPulse = Math.sin(time * 4) * 0.5;
  const gemRadius = 4; // Scaled
  const gemGrad = ctx.createRadialGradient(centerX - 1, tiaraY - 32, 0.5, centerX, tiaraY - 30, gemRadius + gemPulse);
  gemGrad.addColorStop(0, "#ffffff");
  gemGrad.addColorStop(0.3, "#ff1493");
  gemGrad.addColorStop(1, "#8b0000");
  ctx.fillStyle = gemGrad;
  ctx.beginPath();
  ctx.arc(centerX, tiaraY - 30, gemRadius + gemPulse, 0, Math.PI * 2);
  ctx.fill();

  // --- 3D Tail (Springy & Shaded) ---
  const tailAngle = -Math.PI / 4 + Math.sin(time * 5) * 0.2; 
  const tailX = centerX + 100;
  const tailY = bottomY - 120 + totalYOffset;
  
  // Tail stem
  const stemGrad = ctx.createLinearGradient(tailX - 5, tailY, tailX + 5, tailY);
  stemGrad.addColorStop(0, "#d0d0d0");
  stemGrad.addColorStop(0.5, "#ffffff");
  stemGrad.addColorStop(1, "#d0d0d0");
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(tailX + Math.cos(tailAngle) * 90, tailY + Math.sin(tailAngle) * 90);
  ctx.stroke();
  
  // Enlarged furry ball tip (10% larger)
  const ballSize = 38; 
  const ballGrad = ctx.createRadialGradient(tailX + Math.cos(tailAngle) * 90 - 8, tailY + Math.sin(tailAngle) * 90 - 8, 8, tailX + Math.cos(tailAngle) * 90, tailY + Math.sin(tailAngle) * 90, ballSize);
  ballGrad.addColorStop(0, "#ffffff");
  ballGrad.addColorStop(1, "#e0e0e0");
  ctx.fillStyle = ballGrad;
  ctx.beginPath();
  ctx.arc(tailX + Math.cos(tailAngle) * 90, tailY + Math.sin(tailAngle) * 90, ballSize, 0, Math.PI * 2);
  ctx.fill();

  // --- Hands & Collar (3D Update) ---
  if (isGraspingCollar) {
    drawRiderHands(ctx, centerX, bottomY, totalYOffset);
    
    // Collar (3D Band)
    const collarY = bottomY - 145 + totalYOffset;
    const collarGrad = ctx.createLinearGradient(centerX - 70, collarY, centerX - 70, collarY + 25);
    collarGrad.addColorStop(0, "#c71585");
    collarGrad.addColorStop(0.5, "#ff69b4");
    collarGrad.addColorStop(1, "#c71585");
    ctx.fillStyle = collarGrad;
    ctx.fillRect(centerX - 70, collarY, 140, 25);
    
    // White diamonds
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    for(let i=0; i<5; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX - 55 + i * 28, collarY + 12);
        ctx.lineTo(centerX - 50 + i * 28, collarY + 6);
        ctx.lineTo(centerX - 45 + i * 28, collarY + 12);
        ctx.lineTo(centerX - 50 + i * 28, collarY + 18);
        ctx.closePath();
        ctx.fill();
    }
    
    // Large Diamond Charm (Faceted 3D & Shimmering)
    const charmShimmer = Math.sin(time * 3) * 0.5 + 0.5;
    const charmGrad = ctx.createRadialGradient(centerX - 5, collarY + 35, 2, centerX, collarY + 40, 15 + charmShimmer * 2);
    charmGrad.addColorStop(0, "#ffffff");
    charmGrad.addColorStop(0.5, "#e0ffff");
    charmGrad.addColorStop(1, "#afeeee");
    ctx.fillStyle = charmGrad;
    ctx.beginPath();
    ctx.moveTo(centerX, collarY + 25);
    ctx.lineTo(centerX - 15, collarY + 40);
    ctx.lineTo(centerX, collarY + 55);
    ctx.lineTo(centerX + 15, collarY + 40);
    ctx.closePath();
    ctx.fill();
  } else {
    // Default hand position (resting on fur)
    const handY = bottomY - 110 + totalYOffset;
    const handGrad = ctx.createRadialGradient(centerX - 55, handY, 5, centerX - 50, handY + 5, 20);
    handGrad.addColorStop(0, "#3b2219");
    handGrad.addColorStop(1, "#2a1811");
    ctx.fillStyle = handGrad;
    ctx.beginPath();
    ctx.arc(centerX - 50, handY, 18, 0, Math.PI * 2);
    ctx.arc(centerX + 50, handY, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Paws
  drawPaw(ctx, centerX - 100, bottomY - 20 + totalYOffset);
  drawPaw(ctx, centerX + 100, bottomY - 20 + totalYOffset);

  ctx.restore();
}
