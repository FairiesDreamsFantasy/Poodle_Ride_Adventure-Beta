import { GameState, AREA_DIMENSIONS, GRID_SIZE } from '../../../../../System/Logic/Engine/GameLogic';
import { TILES } from '../../../../../System/Building_Blocks/BlocksConstants';
import { drawFloorTiling } from '../../../../../System/Visuals/Rendering/BuildingBlockRenderer';

export function drawRuggedPlayField(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  const currentDims = AREA_DIMENSIONS[state.area] || { width: GRID_SIZE, height: GRID_SIZE };
  const viewScale = width / currentDims.width;

  // Floor (Using centralized forest green tiles)
  const forestTile = TILES.find(t => t.id === 'ceramic_tile_forest')!;
  const scrollX = -state.gridX * viewScale;
  const scrollY = -state.gridY * viewScale;

  drawFloorTiling(ctx, forestTile, width, height - horizon, scrollX, scrollY, viewScale * 50);

  // Forest floor accents (brown and dark green patches)
  for (let i = 0; i < width; i += 100) {
    for (let j = horizon; j < height; j += 100) {
      if ((i + j) % 300 === 0) {
        ctx.fillStyle = "rgba(139, 69, 19, 0.2)"; // Saddle Brown
        ctx.beginPath();
        ctx.arc(i + 25, j + 25, 20, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // Circular Rug (Centered at 1000, 1000 in game coordinates)
  // The rug is rounded and large.
  const rugRadius = 300;
  const rugX = width / 2;
  const rugY = horizon + (height - horizon) / 2;

  ctx.save();
  // Red edge
  ctx.fillStyle = "#ff0000";
  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRadius, rugRadius * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Green center
  ctx.fillStyle = "#008000";
  ctx.beginPath();
  ctx.ellipse(rugX, rugY, rugRadius - 10, (rugRadius - 10) * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // High Ceiling (Visual indicator - Consistent 45-foot height)
  ctx.save();
  ctx.fillStyle = "#1a1a1a"; // Dark ceiling
  ctx.fillRect(0, 0, width, horizon * 0.3);
  
  // Ceiling beams to show height/depth
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  for (let i = 0; i < width; i += 200) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, horizon * 0.3);
    ctx.stroke();
  }
  ctx.restore();

  // Walls (Ultra smooth design, colored green)
  ctx.fillStyle = "#2E8B57"; // Sea Green
  ctx.fillRect(0, horizon * 0.3, width, horizon * 0.7);

  // North Archway (to Foyer)
  if (state.direction === 'North') {
    const dist = Math.abs(state.gridY - 2000);
    const scale = 400 / (dist + 50);
    const archW = 300 * scale;
    const archH = 200 * scale;
    const archX = width / 2 - archW / 2;
    const archY = horizon - archH;

    ctx.fillStyle = "#000000"; // Inside archway
    ctx.beginPath();
    ctx.moveTo(archX, horizon);
    ctx.lineTo(archX, archY);
    ctx.arc(width / 2, archY, archW / 2, Math.PI, 0);
    ctx.lineTo(archX + archW, horizon);
    ctx.fill();

    // Striped green and gold horizontal stripes on the archway frame
    ctx.save();
    ctx.lineWidth = 10 * scale;
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = i % 2 === 0 ? "#008000" : "#FFD700";
      ctx.beginPath();
      ctx.arc(width / 2, archY, archW / 2 + i * 2 * scale, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // South Doorway (to Simulated Garden Area)
  if (state.direction === 'South') {
    const dist = state.gridY;
    const scale = 400 / (dist + 50);

    // Wall Texture (Wood segments)
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(0, 0, width, horizon);

    const doorW = 200 * scale;
    const doorH = 250 * scale;
    const doorX = width / 2 - doorW / 2;
    const doorY = horizon - doorH;

    ctx.fillStyle = "#000000"; // Open doorway
    ctx.fillRect(doorX, doorY, doorW, doorH);
    
    // Door frame
    ctx.strokeStyle = "#A0522D"; // Sienna frame
    ctx.lineWidth = 10 * scale;
    ctx.strokeRect(doorX, doorY, doorW, doorH);
  }
}
