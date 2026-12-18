import { GameState, AREA_DIMENSIONS } from '../../../../../System/Logic/Engine/GameLogic';

/**
 * WEST GRAND ARCADE RENDERER
 * A distinctive transition lounge with gold accents and a high-quality aesthetic.
 */
export function drawWestGrandArcade(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const currentDims = AREA_DIMENSIONS.WestGrandArcade;

  ctx.save();

  // Floor (Polished White Marble with Gold trim)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Gold Tile Lines
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1;
  const tileSize = 100;
  for (let x = 0; x < width; x += tileSize) {
    ctx.beginPath(); ctx.moveTo(x, horizon); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = horizon; y < height; y += tileSize) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }

  // Walls (Sea Green Art Deco style)
  ctx.fillStyle = "#2E8B57"; // Sea Green
  ctx.fillRect(0, 0, width, horizon);

  // Ceiling (Art Deco Polygons)
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(0, 0, width, horizon * 0.2);

  // Structural Pillars (12 inches thick as per the pattern)
  const pillarWidth = (1 / currentDims.width) * width; // 1 foot thick
  const pillarSpacing = (100 / currentDims.width) * width; // 100ft spacing
  ctx.fillStyle = '#d4af37'; // Gold Pillars
  for (let x = 0; x < width; x += pillarSpacing) {
    ctx.fillRect(x, 0, pillarWidth, height);
    
    // Cross-bracing "X" logic for structural strength (Artistic visual)
    if (state.pixelRatio >= 0.5) {
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + pillarSpacing, horizon);
      ctx.moveTo(x + pillarSpacing, 0);
      ctx.lineTo(x, horizon);
      ctx.stroke();
    }
  }

  // North Boundary Wall (to Grand Playground)
  // Walls at x=11 to x=1989
  const wallStartX = (11 / currentDims.width) * width;
  const wallEndX = (1989 / currentDims.width) * width;
  if (state.direction === 'North') {
    const dist = Math.abs(state.gridY - 2000);
    const scale = 400 / (dist + 50);
    const wallY = horizon - 150 * scale;
    const wallH = 300 * scale;
    
    ctx.fillStyle = "#2E8B57";
    // West piece of wall
    ctx.fillRect(wallStartX, wallY, wallEndX - wallStartX, wallH);
    
    // The openings at x1-10 and x1990-2000 are clear
  }

  // East Boundary Door (to Rugged Play Field)
  if (state.direction === 'East') {
    const dist = Math.abs(state.gridX - 2000);
    if (dist <= 150) {
      const scale = 400 / (dist + 50);
      const doorW = 40 * scale; // Width in pixels
      const doorH = 200 * scale;
      const doorY = horizon - doorH;
      const doorX = width / 2 - doorW / 2;
      
      // Black Void for transition
      ctx.fillStyle = "#000000";
      ctx.fillRect(doorX, doorY, doorW, doorH);
      
      // Gold and Green Striped Frame
      ctx.lineWidth = 10 * scale;
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "#008000" : "#d4af37";
        ctx.strokeRect(doorX - i*2*scale, doorY - i*2*scale, doorW + i*4*scale, doorH + i*2*scale);
      }
    }
  }

  ctx.restore();
}
