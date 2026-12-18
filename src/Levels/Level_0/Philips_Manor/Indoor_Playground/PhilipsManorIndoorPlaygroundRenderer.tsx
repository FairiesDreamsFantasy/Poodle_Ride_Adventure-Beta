import { GameState, AREA_DIMENSIONS } from '../../../../System/Logic/Engine/GameLogic';

/**
 * PHILIP'S MANOR INDOOR PLAYGROUND RENDERER
 * 3000x2000 feet area
 */
export function drawPhilipsManorIndoorPlayground(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area];
  const horizon = height * 0.5;
  const viewScale = width / currentDims.width;

  ctx.save();

  // 1. Floor: 20% Tiles, 80% Jungle Carpet
  // Let's divide the floor into segments. 
  // Tiles will be white ceramic.
  const sliceCount = 30;
  for (let z = sliceCount; z > 0; z--) {
    const y1 = horizon + (1 / z) * 600;
    const y2 = z === 1 ? height : horizon + (1 / (z - 1)) * 600;
    const h = y2 - y1;
    
    const xSegments = 10;
    for (let x = 0; x < xSegments; x++) {
      const x1 = (x / xSegments) * width;
      const x2 = ((x + 1) / xSegments) * width;
      const w = x2 - x1;
      
      // Determine if Tile or Carpet
      // 20% tiles (let's say first 2 segments)
      if (x < 2) {
          ctx.fillStyle = '#FFFFFF'; // White ceramic tiles
          ctx.fillRect(x1, y1, w, h);
          ctx.strokeStyle = 'rgba(0,0,0,0.1)';
          ctx.strokeRect(x1, y1, w, h);
      } else {
          // Jungle Carpet
          ctx.fillStyle = '#228B22'; // Dark Forest Green base
          ctx.fillRect(x1, y1, w, h);
          // Texture patterns (leaves/roots)
          ctx.fillStyle = '#006400';
          for(let i=0; i<5; i++) {
              ctx.beginPath();
              ctx.arc(x1 + Math.random()*w, y1 + Math.random()*h, 2*Math.random()*viewScale, 0, Math.PI*2);
              ctx.fill();
          }
      }
    }
  }

  // 2. Ceiling (22.5 feet high)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, horizon);

  // 3. Walls: Jungle Theme Ceramic Tiles
  // Drawing some vines and leaves on the side walls/back wall
  const drawJungleWall = (x: number, y: number, w: number, h: number) => {
      ctx.fillStyle = '#1B4D3E'; // Deep jungle green
      ctx.fillRect(x, y, w, h);
      // Tiles
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      for(let tx=0; tx<w; tx+=20) {
          ctx.beginPath(); ctx.moveTo(x+tx, y); ctx.lineTo(x+tx, y+h); ctx.stroke();
      }
      // Vine designs
      ctx.strokeStyle = '#32CD32';
      ctx.lineWidth = 2;
      for(let i=0; i<3; i++) {
          ctx.beginPath();
          ctx.moveTo(x + Math.random()*w, y);
          ctx.bezierCurveTo(x + Math.random()*w, y+h*0.3, x + Math.random()*w, y+h*0.7, x + Math.random()*w, y+h);
          ctx.stroke();
      }
  };

  // 4. Archway Logic
  // At East end (connecting to Foyer)
  if (state.direction === 'East' && state.gridX >= 2750) {
      const dist = 3000 - state.gridX;
      const scale = 400 / (dist + 50);
      const wallH = 400 * scale;
      const wallY = horizon - wallH * 0.5;
      
      drawJungleWall(0, wallY, width, wallH);
      
      // Archway at South end (0-20 feet from South wall)
      // Looking East: South is to the RIGHT on screen (Y=0).
      const visualArchW = 150 * scale;
      const visualArchH = 250 * scale;
      
      if (state.gridY < 200) {
          ctx.fillStyle = '#000';
          // South end archway (right side of center looking East)
          ctx.fillRect(width - 250*scale, wallY + wallH - visualArchH, visualArchW, visualArchH);
          
          // Jungle Arch design
          ctx.strokeStyle = '#228B22';
          ctx.lineWidth = 4 * scale;
          ctx.strokeRect(width - 250*scale, wallY + wallH - visualArchH, visualArchW, visualArchH);
      }
  }

  ctx.restore();
}
