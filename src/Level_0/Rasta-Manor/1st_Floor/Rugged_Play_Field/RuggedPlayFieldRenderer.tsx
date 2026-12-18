import { GameState, GRID_SIZE } from '../../../../System/Logic/Engine/GameLogic';

export function drawRuggedPlayField(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  // Floor (Ceramic tiles with forest floor theme)
  ctx.fillStyle = "#228B22"; // Forest Green base
  ctx.fillRect(0, horizon, width, height - horizon);

  // Draw ceramic tile grid with forest floor accents
  ctx.save();
  ctx.strokeStyle = "rgba(0, 0, 0, 0.1)"; // Subtle tile lines
  ctx.lineWidth = 1;
  const tileSize = 50;
  for (let i = 0; i < width; i += tileSize) {
    ctx.beginPath();
    ctx.moveTo(i, horizon);
    ctx.lineTo(i, height);
    ctx.stroke();
  }
  for (let j = horizon; j < height; j += tileSize) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(width, j);
    ctx.stroke();
  }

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

  // High Ceiling (Visual indicator)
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
