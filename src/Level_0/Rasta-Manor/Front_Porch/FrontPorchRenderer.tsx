import { GameState, AREA_DIMENSIONS } from '../../../System/Logic/Engine/GameLogic';

/**
 * FRONT PORCH RENDERER
 * Part of the Rasta-Manor powerhouse.
 */
export function drawFrontPorch(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';
  const currentDims = AREA_DIMENSIONS.FrontPorch;

  ctx.save();
  
  // Floor (Pink and white checked ceramic)
  const tileSize = 40;
  for (let x = 0; x < width; x += tileSize) {
    for (let y = horizon; y < height; y += tileSize) {
      ctx.fillStyle = (Math.floor(x / tileSize) + Math.floor(y / tileSize)) % 2 === 0 ? '#ffffff' : '#ffc0cb';
      ctx.fillRect(x, y, tileSize, tileSize);
    }
  }
  
  // Ceiling / Overhang (Wood beams with built-in garden and skylights)
  ctx.fillStyle = isNight ? '#0d0d0d' : '#3d2b1f';
  ctx.fillRect(0, 0, width, horizon);

  // Skylights
  ctx.fillStyle = 'rgba(173, 216, 230, 0.3)';
  for (let x = 100; x < width; x += 400) {
    ctx.fillRect(x, 50, 200, 100);
  }

  // Pillars (5-foot thick, 40 feet apart)
  // Functional pillars as drainage systems
  const pillarWidth = (5 / currentDims.width) * width;
  const pillarSpacing = (40 / currentDims.width) * width;
  ctx.fillStyle = '#808080'; // Stone/Concrete
  for (let x = 0; x < width; x += pillarSpacing) {
    ctx.fillRect(x, 0, pillarWidth, height);
    
    // Drainage detail (vertical line)
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + pillarWidth / 2, 0);
    ctx.lineTo(x + pillarWidth / 2, height);
    ctx.stroke();
  }

  // Overhang Garden (Visible at the top edge)
  ctx.fillStyle = '#228B22'; // Forest Green
  ctx.fillRect(0, 0, width, 40);
  
  ctx.restore();
}

/**
 * PORCH SOUNDS
 * Placeholder for porch-specific sounds.
 */
export function playPorchAmbient(ctx: AudioContext) {
  // TODO: Implement porch ambient sounds
}
