/**
 * ANIMAL RENDERER
 * Specialized canvas rendering logic for non-poodle rideable animals.
 */

import { drawRiderLegs } from './Primary_Characters/Fairy-Rider/Animations/RiderRenderer';

export function drawAnimalRiderView(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  time: number,
  animalName: string
) {
  const centerX = width / 2;
  const bottomY = height - 50;
  ctx.save();

  // Subtle bounce common to all animals
  const bounce = Math.sin(time * 4) * 4;
  const totalYOffset = (isLeaning ? 40 : 0) + bounce;

  switch (animalName) {
    case 'Female Opossum':
      drawOpossum(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'White Rabbit':
      drawRabbit(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'White Goose':
      drawGoose(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'Pink Pony':
      drawPony(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'White Fox':
      drawFox(ctx, centerX, bottomY, totalYOffset, time);
      break;
    default:
      // Fallback or poodles are handle elsewhere
      break;
  }

  // Draw Rider on top of all animals (generic position)
  drawGenericRider(ctx, centerX, bottomY, totalYOffset, animalName);

  ctx.restore();
}

function drawGenericRider(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, animal: string) {
  const riderY = bottomY - 180 + totalYOffset;
  const riderWidth = 70;
  const riderHeight = 90;

  // Blue onesie
  const grad = ctx.createLinearGradient(centerX - 35, riderY, centerX + 35, riderY);
  grad.addColorStop(0, "#00008b");
  grad.addColorStop(0.5, "#0000ff");
  grad.addColorStop(1, "#00008b");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(centerX, riderY, riderWidth / 2, riderHeight / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = "#3b2219";
  ctx.beginPath();
  ctx.arc(centerX, riderY - 55, 20, 0, Math.PI * 2);
  ctx.fill();

  // Legs (fused into animal)
  drawRiderLegs(ctx, centerX, bottomY + 20, totalYOffset);
}

function drawOpossum(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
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

function drawRabbit(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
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

function drawGoose(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // White oval body
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 110, 80, 0, 0, Math.PI * 2);
  ctx.fill();

  // Long neck
  const neckSway = Math.sin(time * 2) * 20;
  ctx.lineWidth = 40;
  ctx.strokeStyle = "white";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(centerX, bottomY - 140 + totalYOffset);
  ctx.quadraticCurveTo(centerX + neckSway, bottomY - 220 + totalYOffset, centerX, bottomY - 300 + totalYOffset);
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 300 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.fill();

  // Orange beak
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.moveTo(centerX - 10, bottomY - 310 + totalYOffset);
  ctx.lineTo(centerX + 60, bottomY - 290 + totalYOffset);
  ctx.lineTo(centerX - 10, bottomY - 280 + totalYOffset);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "black";
  ctx.beginPath();
  ctx.arc(centerX - 10, bottomY - 315 + totalYOffset, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawPony(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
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

function drawFox(ctx: CanvasRenderingContext2D, centerX: number, bottomY: number, totalYOffset: number, time: number) {
  // Butterfly Wings (Vibrant colors)
  const wingWave = Math.sin(time * 5) * 0.2;
  const wingGrad = ctx.createRadialGradient(centerX, bottomY - 150 + totalYOffset, 20, centerX, bottomY - 150 + totalYOffset, 250);
  wingGrad.addColorStop(0, "#ff00ff");
  wingGrad.addColorStop(0.5, "#4b0082");
  wingGrad.addColorStop(1, "#0000ff");
  ctx.fillStyle = wingGrad;
  
  // Left Wing
  ctx.beginPath();
  ctx.ellipse(centerX - 120, bottomY - 180 + totalYOffset, 150, 220, Math.PI/6 + wingWave, 0, Math.PI * 2);
  ctx.fill();
  
  // Right Wing
  ctx.beginPath();
  ctx.ellipse(centerX + 120, bottomY - 180 + totalYOffset, 150, 220, -Math.PI/6 - wingWave, 0, Math.PI * 2);
  ctx.fill();

  // White Body
  ctx.fillStyle = "#fdf5e6";
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 100 + totalYOffset, 100, 70, 0, 0, Math.PI * 2);
  ctx.fill();

  // Peach skin / face
  ctx.fillStyle = "#ffdab9";
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 240 + totalYOffset, 60, 0, Math.PI * 2);
  ctx.fill();

  // Pinkish red side puffs (hair)
  ctx.fillStyle = "#ff4d4d";
  ctx.beginPath();
  ctx.arc(centerX - 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.arc(centerX + 70, bottomY - 240 + totalYOffset, 35, 0, Math.PI * 2);
  ctx.fill();

  // Shiny pink warm nose
  const noseGrad = ctx.createRadialGradient(centerX - 2, bottomY - 212 + totalYOffset, 2, centerX, bottomY - 210 + totalYOffset, 12);
  noseGrad.addColorStop(0, "#ffc0cb");
  noseGrad.addColorStop(1, "#ff69b4");
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(centerX, bottomY - 210 + totalYOffset, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Blue eyes with circular pupils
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
  ctx.fillStyle = "black";
  ctx.beginPath();
  ctx.arc(centerX - 25, bottomY - 250 + totalYOffset, 3, 0, Math.PI * 2);
  ctx.arc(centerX + 25, bottomY - 250 + totalYOffset, 3, 0, Math.PI * 2);
  ctx.fill();

  // Diamond necklace
  ctx.strokeStyle = "#silver";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(centerX, bottomY - 200 + totalYOffset, 45, 0, Math.PI);
  ctx.stroke();
}
