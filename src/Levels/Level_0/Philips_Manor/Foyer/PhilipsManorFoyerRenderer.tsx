import { GameState, AREA_DIMENSIONS } from '../../../../System/Logic/Engine/GameLogic';

/**
 * PHILIP'S MANOR FOYER RENDERER
 */
export function drawPhilipsManorFoyer(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area];
  const horizon = height * 0.5;
  const viewScale = width / currentDims.width;

  ctx.save();

  // 1. Floor: Yellow and Lavender checked ceramic tiles
  const sliceCount = 30;
  for (let z = sliceCount; z > 0; z--) {
    const y1 = horizon + (1 / z) * 600;
    const y2 = z === 1 ? height : horizon + (1 / (z - 1)) * 600;
    const h = y2 - y1;
    
    const xTiles = 20;
    for (let x = 0; x < xTiles; x++) {
      const x1 = (x / xTiles) * width;
      const x2 = ((x + 1) / xTiles) * width;
      const w = x2 - x1;
      
      const isYellow = (z + x) % 2 === 0;
      ctx.fillStyle = isYellow ? '#FFFF00' : '#E6E6FA'; // Yellow / Lavender
      ctx.fillRect(x1, y1, w, h);
    }
  }

  // 2. Circular Rug (1000 feet wide)
  // Distance from center of foyer
  const rugRadius = 500; // feet
  const centerX = currentDims.width / 2;
  const centerY = currentDims.height / 2;
  
  // Transform to screen space
  const rugDistZ = (centerY - state.gridY) / 100;
  if (rugDistZ > 0) {
    const screenRugY = horizon + (1 / rugDistZ) * 600;
    const screenRugRadius = (rugRadius / rugDistZ) * (width / currentDims.width);
    
    ctx.save();
    ctx.translate(width / 2, screenRugY);
    ctx.scale(1, 0.4); // Oval perspective
    ctx.fillStyle = '#4B0082'; // Indigo rug
    ctx.beginPath();
    ctx.arc(0, 0, screenRugRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Sections
    for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(i * Math.PI / 4) * screenRugRadius, Math.sin(i * Math.PI / 4) * screenRugRadius);
        ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Ceiling (22.5 feet high)
  ctx.fillStyle = '#FDFDFD';
  ctx.fillRect(0, 0, width, horizon);

  // 4. Walls with Moonbow Design
  const moonbowColors = ['#FADADD', '#FFFACD', '#E0FFFF', '#E6E6FA', '#F0FFF0']; // Soft pastel rainbow
  ctx.save();
  ctx.globalAlpha = 0.6;
  const stripeW = width * 0.05;
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = moonbowColors[i % moonbowColors.length];
    // Left Wall
    ctx.fillRect(i * stripeW, 0, stripeW, height);
    // Right Wall
    ctx.fillRect(width - (i + 1) * stripeW, 0, stripeW, height);
  }
  ctx.restore();

  // Entrance/Exit Wall Logic (South Wall)
  if (state.direction === 'South' && state.gridY <= 250) {
     const dist = state.gridY;
     const scale = 400 / (dist + 50);
     const wallH = 400 * scale; // Represents 22.5 feet high roughly
     const wallY = horizon - wallH * 0.5;
     
     // Wall Background (Moonbow stripe decoration)
     ctx.fillStyle = '#E6E6FA'; 
     ctx.fillRect(0, wallY, width, wallH);
     
     // Windows overlooking Rasta-Manor
     const winW = 150 * scale;
     const winH = 100 * scale;
     const wingGap = 200 * scale;
     
     ctx.fillStyle = '#ADD8E6'; // Glass
     // Left Window
     ctx.fillRect(width/2 - winW - wingGap, wallY + 50*scale, winW, winH);
     // Right Window
     ctx.fillRect(width/2 + wingGap, wallY + 50*scale, winW, winH);
     
     // Window Frames
     ctx.strokeStyle = '#FFF';
     ctx.lineWidth = 2 * scale;
     ctx.strokeRect(width/2 - winW - wingGap, wallY + 50*scale, winW, winH);
     ctx.strokeRect(width/2 + wingGap, wallY + 50*scale, winW, winH);
     
     // Decorative view inside windows (mini Rasta-Manor)
     ctx.fillStyle = '#FFF';
     ctx.fillRect(width/2 - winW - wingGap + 20*scale, wallY + 70*scale, 30*scale, 30*scale); // Small white block for Rasta-Manor

     // Doorway trim (pixelated tile pattern)
     const visualDoorW = 150 * scale;
     const doorH = 250 * scale;
     const midX = width / 2;
     
     // Trim
     ctx.fillStyle = '#333';
     ctx.fillRect(midX - visualDoorW * 0.5 - 10 * scale, wallY + wallH - doorH - 10 * scale, visualDoorW + 20 * scale, doorH + 10 * scale);
     
     // Doors with yellow and pink triangular pattern
     ctx.save();
     ctx.beginPath();
     ctx.rect(midX - visualDoorW * 0.5, wallY + wallH - doorH, visualDoorW, doorH);
     ctx.clip();
     
     const triSize = 15 * scale;
     for (let tx = 0; tx < visualDoorW / triSize + 1; tx++) {
         for (let ty = 0; ty < doorH / triSize + 1; ty++) {
             const x = midX - visualDoorW * 0.5 + tx * triSize;
             const y = wallY + wallH - doorH + ty * triSize;
             
             ctx.fillStyle = '#FFC0CB';
             ctx.beginPath();
             ctx.moveTo(x, y); ctx.lineTo(x + triSize, y); ctx.lineTo(x, y + triSize);
             ctx.fill();
             
             ctx.fillStyle = '#FFFF00';
             ctx.beginPath();
             ctx.moveTo(x + triSize, y); ctx.lineTo(x + triSize, y + triSize); ctx.lineTo(x, y + triSize);
             ctx.fill();
         }
     }
     ctx.restore();
  }

  // West Wall Logic (Archway to Indoor Playground at Y=0-20)
  if (state.direction === 'West' && state.gridX <= 250) {
      const dist = state.gridX;
      const scale = 400 / (dist + 50);
      const wallH = 400 * scale;
      const wallY = horizon - wallH * 0.5;
      
      ctx.fillStyle = '#E6E6FA'; 
      ctx.fillRect(0, wallY, width, wallH);
      
      // Archway at South end (in Foyer looking West, South is to the LEFT on screen, Y=0 is South)
      // Since Y=2000 is North, Y=0 is South.
      // If we are looking West, North is Right, South is Left.
      const archW = 150 * scale; // Artistic width
      const archH = 300 * scale;
      
      // The archway is at Y=[0, 20] feet.
      // If state.gridY is close to 10, the archway is right in front of us.
      if (state.gridY < 200) {
          ctx.save();
          // Drawing a jungle themed archway
          ctx.fillStyle = '#000';
          ctx.fillRect(100*scale, wallY + wallH - archH, archW, archH);
          
          // Jungle design around archway
          ctx.strokeStyle = '#228B22';
          ctx.lineWidth = 5 * scale;
          ctx.strokeRect(100*scale, wallY + wallH - archH, archW, archH);
          
          // 2D Jungle design (leaves)
          ctx.fillStyle = '#006400';
          for(let i=0; i<10; i++) {
              ctx.beginPath();
              ctx.arc(100*scale + Math.random()*archW, wallY + wallH - archH + Math.random()*archH, 5*scale, 0, Math.PI*2);
              ctx.fill();
          }
          ctx.restore();
      }
  }

  ctx.restore();
}
