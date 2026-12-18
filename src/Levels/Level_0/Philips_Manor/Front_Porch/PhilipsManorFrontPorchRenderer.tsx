import { GameState, AREA_DIMENSIONS } from '../../../../System/Logic/Engine/GameLogic';

/**
 * PHILIP'S MANOR FRONT PORCH RENDERER
 */
export function drawPhilipsManorFrontPorch(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area];
  const horizon = height * 0.5;
  const viewScale = width / currentDims.width;

  ctx.save();

  // Floor: Violet and Yellow checked ceramic tiles
  const sliceCount = 20;
  for (let z = sliceCount; z > 0; z--) {
    const y1 = horizon + (1 / z) * 400;
    const y2 = z === 1 ? height : horizon + (1 / (z - 1)) * 400;
    const h = y2 - y1;
    
    const xTiles = 20;
    for (let x = 0; x < xTiles; x++) {
      const x1 = (x / xTiles) * width;
      const x2 = ((x + 1) / xTiles) * width;
      const w = x2 - x1;
      
      const isViolet = (z + x) % 2 === 0;
      ctx.fillStyle = isViolet ? '#8A2BE2' : '#FFFF00'; // Violet / Yellow
      ctx.fillRect(x1, y1, w, h);
      
      // Tile borders
      ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      ctx.strokeRect(x1, y1, w, h);
    }
  }

  // Ceiling: White
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, horizon);

  // North Wall (Yellow)
  if (state.direction === 'North' && state.gridY >= 150) {
    const dist = 250 - state.gridY;
    const scale = 400 / (dist + 50);
    const wallH = 400 * scale;
    const wallY = horizon - wallH * 0.5;
    
    ctx.fillStyle = '#FFFF00'; // Yellow wall
    ctx.fillRect(0, wallY, width, wallH);
    
    // Doorway trim (pixelated tile pattern)
    const midX = width / 2;
    const doorW = 20 * (width / 8000) * 100 * scale; // Adjusting for visual scale
    const visualDoorW = 200 * scale; // Artistic representation
    const doorH = 300 * scale;
    
    // Trim
    ctx.fillStyle = '#333';
    ctx.fillRect(midX - visualDoorW * 0.5 - 10 * scale, wallY + wallH - doorH - 10 * scale, visualDoorW + 20 * scale, doorH + 10 * scale);
    // Pixelated trim pattern
    for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#555' : '#777';
        ctx.fillRect(midX - visualDoorW * 0.5 - 10 * scale, wallY + wallH - doorH - 10 * scale + (i * 10 * scale), 5 * scale, 5 * scale);
        ctx.fillRect(midX + visualDoorW * 0.5 + 5 * scale, wallY + wallH - doorH - 10 * scale + (i * 10 * scale), 5 * scale, 5 * scale);
    }

    // Doors with yellow and pink triangular pattern
    ctx.save();
    ctx.beginPath();
    ctx.rect(midX - visualDoorW * 0.5, wallY + wallH - doorH, visualDoorW, doorH);
    ctx.clip();
    
    // Yellow and Pink triangles
    const triSize = 20 * scale;
    for (let tx = 0; tx < visualDoorW / triSize + 1; tx++) {
        for (let ty = 0; ty < doorH / triSize + 1; ty++) {
            const x = midX - visualDoorW * 0.5 + tx * triSize;
            const y = wallY + wallH - doorH + ty * triSize;
            
            // Pink triangle
            ctx.fillStyle = '#FFC0CB';
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + triSize, y);
            ctx.lineTo(x, y + triSize);
            ctx.fill();
            
            // Yellow triangle
            ctx.fillStyle = '#FFFF00';
            ctx.beginPath();
            ctx.moveTo(x + triSize, y);
            ctx.lineTo(x + triSize, y + triSize);
            ctx.lineTo(x, y + triSize);
            ctx.fill();
        }
    }
    ctx.restore();
  }

  ctx.restore();
}
