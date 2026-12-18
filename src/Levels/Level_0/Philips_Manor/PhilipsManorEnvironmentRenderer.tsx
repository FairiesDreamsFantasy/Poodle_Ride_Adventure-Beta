import { GameState, AREA_DIMENSIONS } from '../../../System/Logic/Engine/GameLogic';

/**
 * PHILIP'S MANOR LAND RENDERER
 * 8000x9500 feet area
 */
export function drawPhilipsManorLand(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area];
  const horizon = height * 0.5;
  const viewScale = width / currentDims.width;

  ctx.save();
  // Ground: Grass-like land
  ctx.fillStyle = '#228B22'; // Forest Green
  ctx.fillRect(0, horizon, width, height - horizon);

  // Sky
  ctx.fillStyle = '#87CEEB'; // Sky Blue
  ctx.fillRect(0, 0, width, horizon);

  // Pixelated Manor in the distance
  if (state.direction === 'North') {
    const dist = currentDims.height - state.gridY;
    const scale = 2000 / (dist + 500); // Distance fade
    const manorW = 400 * scale;
    const manorH = 300 * scale;
    const manorX = width / 2 - manorW / 2;
    const manorY = horizon - manorH;

    // Drawing a blocky manor
    ctx.fillStyle = '#F0E68C'; // Khaki
    ctx.fillRect(manorX, manorY, manorW, manorH);
    
    // Roof
    ctx.fillStyle = '#8B0000';
    ctx.beginPath();
    ctx.moveTo(manorX, manorY);
    ctx.lineTo(manorX + manorW / 2, manorY - 50 * scale);
    ctx.lineTo(manorX + manorW, manorY);
    ctx.fill();

    // Windows
    ctx.fillStyle = '#ADD8E6';
    for(let i=0; i<3; i++) {
        ctx.fillRect(manorX + 50*scale + i*100*scale, manorY+50*scale, 40*scale, 40*scale);
    }
  }

  ctx.restore();
}

/**
 * PHILIP'S MANOR SIDEWALK/STREET RENDERER
 */
export function drawPhilipsManorOutdoor(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area];
  const horizon = height * 0.5;

  ctx.save();
  if (state.area.includes('Sidewalk')) {
      // Brick Sidewalk
      ctx.fillStyle = '#8B4513'; // Saddle Brown
      ctx.fillRect(0, horizon, width, height - horizon);
      // Grid lines for bricks
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      for(let i=0; i<width; i+=50) {
          ctx.beginPath(); ctx.moveTo(i, horizon); ctx.lineTo(i, height); ctx.stroke();
      }
  } else if (state.area.includes('Street')) {
      // Street
      ctx.fillStyle = '#333333';
      ctx.fillRect(0, horizon, width, height - horizon);
      // Yellow line
      ctx.fillStyle = '#FFFF00';
      ctx.fillRect(0, horizon + (height - horizon) * 0.5 - 2, width, 4);
  }

  // Sky
  ctx.fillStyle = '#87CEEB';
  ctx.fillRect(0, 0, width, horizon);

  ctx.restore();
}
