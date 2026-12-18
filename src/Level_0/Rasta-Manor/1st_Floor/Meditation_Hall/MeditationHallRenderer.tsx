import { GameState, GRID_SIZE } from '../../../../System/Logic/Engine/GameLogic';

const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export function drawMeditationHall(ctx: CanvasRenderingContext2D, width: number, height: number, horizon: number, state: GameState) {
  const isNight = state.lightingMode === 'Night';
  const isEvening = state.lightingMode === 'Evening';

  // Japanese theme floor (Tatami mats)
  ctx.fillStyle = "#D2B48C"; // Tan/Tatami color
  ctx.fillRect(0, horizon, width, height - horizon);

  // Draw tatami mat lines
  ctx.save();
  ctx.strokeStyle = "#8B4513";
  ctx.lineWidth = 1;
  for (let i = 0; i < width; i += 200) {
    ctx.beginPath();
    ctx.moveTo(i, horizon);
    ctx.lineTo(i, height);
    ctx.stroke();
  }
  for (let j = horizon; j < height; j += 100) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(width, j);
    ctx.stroke();
  }
  ctx.restore();

  // Walls
  ctx.fillStyle = "#F5F5DC"; // Beige walls
  ctx.fillRect(0, 0, width, horizon);

  // Rainbow Stripes on Walls (Consistency with Foyer)
  ctx.save();
  ctx.globalAlpha = isNight ? 0.2 : (isEvening ? 0.5 : 0.8);
  const stripeLimit = state.pixelRatio < 1 ? 3 : RAINBOW_COLORS.length;
  const stripeWidth = (width * 0.1) / stripeLimit;
  for (let i = 0; i < stripeLimit; i++) {
    const color = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
    // Left Wall
    ctx.fillStyle = color;
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, height);
    // Right Wall
    ctx.fillStyle = color;
    ctx.fillRect(width - (i + 1) * stripeWidth, 0, stripeWidth, height);
  }
  ctx.restore();

  // Perimeter Walkway (Upper level feel)
  ctx.save();
  const walkwayWidth = width * 0.15; // Matching Foyer's walkway width
  ctx.fillStyle = "rgba(255, 204, 224, 0.4)"; // Soft pink walkway
  
  // North walkway
  ctx.fillRect(0, horizon - 50, width, 50); 
  // West walkway
  ctx.fillRect(0, horizon - 50, walkwayWidth, height - horizon + 50); 
  // East walkway
  ctx.fillRect(width - walkwayWidth, horizon - 50, walkwayWidth, height - horizon + 50); 
  // South walkway (with large window)
  ctx.fillRect(0, height - 50, width, 50);

  // Pillars beneath the perimeter walkway (evenly spaced, 4 feet thick)
  const pillarSpacing = 200 * (width / 2000); // Space them out
  const pillarWidth = 4 * (width / 2000);
  ctx.save();
  for (let x = 0; x <= width; x += pillarSpacing) {
    // Skip center area for open route to garden (x900 to x1100)
    if (x > width * 0.4 && x < width * 0.6) continue;

    // Checked design for pillars
    for (let y = horizon; y < height; y += 20) {
      ctx.fillStyle = (Math.floor(x / pillarSpacing) + Math.floor(y / 20)) % 2 === 0 ? "#ffffff" : "#ffcc00";
      ctx.fillRect(x - pillarWidth/2, y, pillarWidth, 20);
    }
  }
  ctx.restore();

  // South walkway (connected to a window overlooking the garden)
  ctx.save();
  ctx.fillStyle = "rgba(255, 204, 224, 0.6)"; // More opaque for connection
  ctx.fillRect(0, height - 50, width, 50);
  
  // Large Window in South Perimeter Walkway overlooking Garden
  const largeWinW = width * 0.9;
  const largeWinH = 120;
  const largeWinY = height - 170;
  ctx.fillStyle = "rgba(173, 216, 230, 0.5)";
  ctx.fillRect(width/2 - largeWinW/2, largeWinY, largeWinW, largeWinH);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.strokeRect(width/2 - largeWinW/2, largeWinY, largeWinW, largeWinH);
  // Window panes
  ctx.beginPath();
  ctx.moveTo(width/2, largeWinY);
  ctx.lineTo(width/2, largeWinY + largeWinH);
  ctx.stroke();
  ctx.restore();

  // South Wall (Grand Windows & Doors to Back Porch)
  if (state.direction === 'South') {
    const dist = state.gridY;
    const scale = 400 / (dist + 50);
    
    // Rainbow Glass Doors (South Center)
    const sDoorW = 200 * scale; // 20-foot wide format
    const sDoorH = 250 * scale;
    const sDoorX = width / 2 - sDoorW / 2;
    const sDoorY = horizon - sDoorH;

    // Draw the rainbow glass doors
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = RAINBOW_COLORS[i];
      ctx.globalAlpha = 0.6;
      ctx.fillRect(sDoorX + (i * sDoorW) / 7, sDoorY, sDoorW / 7, sDoorH);
    }
    ctx.globalAlpha = 1.0;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2 * scale;
    ctx.strokeRect(sDoorX, sDoorY, sDoorW, sDoorH);

    // Original Windows (Consistency)
    const winW = 150 * scale;
    const winH = 100 * scale;
    const winY = horizon - 250 * scale;
    
    for (let i = -2; i <= 2; i++) {
      if (i === 0) continue; // Skip center for door
      const winX = width / 2 + i * 200 * scale - winW / 2;
      ctx.fillStyle = "rgba(173, 216, 230, 0.6)";
      ctx.fillRect(winX, winY, winW, winH);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(winX, winY, winW, winH);
    }

    // Door to Garden
    const doorW = 200 * scale;
    const doorH = 200 * scale;
    const doorX = width / 2 - doorW / 2;
    const doorY = horizon - doorH;

    ctx.fillStyle = "#000000"; // Open doorway
    ctx.fillRect(doorX, doorY, doorW, doorH);
    
    // Magenta frame (carried over from Foyer)
    ctx.strokeStyle = "#ff00ff";
    ctx.lineWidth = 10 * scale;
    ctx.strokeRect(doorX, doorY, doorW, doorH);
  }

  // North Doorway (to Simulated Garden Area)
  if (state.direction === 'North') {
    const dist = Math.abs(state.gridY - 1000); // Meditation Hall is 1000ft high
    const scale = 400 / (dist + 50);
    const nDoorW = 200 * scale; // 20-foot wide format
    const nDoorH = 250 * scale;
    const nDoorX = width / 2 - nDoorW / 2;
    const nDoorY = horizon - nDoorH;

    ctx.fillStyle = "#000000"; // Open doorway
    ctx.fillRect(nDoorX, nDoorY, nDoorW, nDoorH);
    
    // Striped Archway (Rainbow/Consistency)
    // This archway connects to the Simulated Garden Area.
    ctx.save();
    ctx.lineWidth = 5 * scale;
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
      ctx.beginPath();
      ctx.arc(width / 2, nDoorY, nDoorW / 2 + i * 5 * scale, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }
}
