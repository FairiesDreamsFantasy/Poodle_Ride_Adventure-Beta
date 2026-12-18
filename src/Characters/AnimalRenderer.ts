/**
 * ANIMAL RENDERER
 * Specialized canvas rendering logic for non-poodle rideable animals.
 */

import { drawRiderLegs } from './Riders/Fairy-Rider/Animations/RiderRenderer';
import { drawPony } from './Ponies';
// import { drawGoose } from './Geese';
import { drawOpossum } from './Opossums';
import { drawRabbit } from './Rabbits';
import { drawFox } from './Fox';
import { drawDoria } from './Doria';
import { drawCamreon } from './Chicken';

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
      // drawGoose(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'Pink Pony':
      drawPony(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'White Fox':
      drawFox(ctx, centerX, bottomY, totalYOffset, time);
      break;
    case 'Doria':
      drawDoria(ctx, centerX, bottomY, totalYOffset, time, isLeaning);
      break;
    case 'Camreon':
      drawCamreon(ctx, centerX, bottomY, totalYOffset, time, isLeaning);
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




