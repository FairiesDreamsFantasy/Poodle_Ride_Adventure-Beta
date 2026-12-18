import { GameState } from '../../../../System/Logic/Engine/GameLogic';

const RAINBOW_COLORS = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#8b00ff'];

export function drawCellarRamp(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  ctx.save();
  
  // Ceiling (Hexagonal pattern with golden hue)
  ctx.fillStyle = "#d4af37"; // Golden
  ctx.fillRect(0, 0, width, horizon);
  ctx.globalAlpha = 0.3;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 5; j++) {
      ctx.beginPath();
      const x = i * 100;
      const y = j * 50;
      ctx.moveTo(x + 25, y);
      ctx.lineTo(x + 75, y);
      ctx.lineTo(x + 100, y + 25);
      ctx.lineTo(x + 75, y + 50);
      ctx.lineTo(x + 25, y + 50);
      ctx.lineTo(x, y + 25);
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1.0;

  // Floor (Non-slip ceramic tiles, landing has indigo checked pattern)
  const isLanding = state.gridY < 20;
  ctx.fillStyle = isLanding ? "#4b0082" : "#ffffff"; // Indigo for landing, white for rest
  ctx.fillRect(0, horizon, width, height - horizon);
  
  if (isLanding) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, horizon);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
  }

  // Brass Railings
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(width * 0.02, height);
  ctx.lineTo(width * 0.02, horizon);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(width * 0.98, height);
  ctx.lineTo(width * 0.98, horizon);
  ctx.stroke();

  // Green shade with flowers beneath railing
  ctx.fillStyle = "#006400";
  ctx.fillRect(0, height - 40, width, 40);
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = RAINBOW_COLORS[i % RAINBOW_COLORS.length];
    ctx.beginPath();
    ctx.arc(i * (width / 10) + 20, height - 20, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Exit Sign
  ctx.fillStyle = "#ff4500"; // Red-Orange
  ctx.fillRect(width / 2 - 50, horizon - 100, 100, 50);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("EXIT", width / 2 - 25, horizon - 70);

  ctx.restore();
}

export function drawCellar(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const scale = width / 2000;
  ctx.save();

  // Floor (Ceramic tile with blue borders and white squares)
  const isLanding = state.gridX <= 20 && state.gridY >= 1980; // Arched Landing Square area
  ctx.fillStyle = isLanding ? "#4b0082" : "#ffffff"; // Indigo for landing, white for rest
  ctx.fillRect(0, horizon, width, height - horizon);
  
  if (!isLanding) {
    ctx.strokeStyle = "#0000ff";
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 50 * scale) {
      for (let j = horizon; j < height; j += 50 * scale) {
        ctx.strokeRect(i, j, 50 * scale, 50 * scale);
      }
    }
  } else {
    // Indigo checked pattern for landing
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    for (let i = 0; i < width; i += 20 * scale) {
      ctx.beginPath();
      ctx.moveTo(i, horizon);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
  }

  // Walls (White up to 11 feet, then indigo above)
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, horizon - 150 * scale, width, 150 * scale);
  ctx.fillStyle = "#4b0082";
  ctx.fillRect(0, 0, width, horizon - 150 * scale);

  // --- BOILER ROOM DOOR (Y=1000, Looking North) ---
  const distToBoiler = state.gridY - 1000;
  if (state.direction === 'North' && distToBoiler > 0 && distToBoiler < 200) {
    const bScale = 400 / (distToBoiler + 50);
    const doorW = 14 * bScale;
    const doorH = 20 * bScale; // High door
    // Centered at X:10
    const doorX = (width / 2) + (10 - state.gridX) * bScale;
    const doorY = horizon - doorH;

    // Roll-up gate with horizontal slats
    ctx.fillStyle = "#707070"; // Steel color
    ctx.fillRect(doorX, doorY, doorW, doorH);
    
    // Horizontal slats (Steel/Brass mix)
    ctx.strokeStyle = "#b8860b"; // Dark Goldenrod for Brass
    ctx.lineWidth = 1;
    for (let h = 0; h < doorH; h += 2 * bScale) {
        ctx.beginPath();
        ctx.moveTo(doorX, doorY + h);
        ctx.lineTo(doorX + doorW, doorY + h);
        ctx.stroke();
    }

    // Sign on the right
    const signW = 4 * bScale;
    const signH = 3 * bScale;
    const signX = doorX + doorW + 1 * bScale;
    const signY = doorY + doorH / 2;
    ctx.fillStyle = "#000000";
    ctx.fillRect(signX, signY, signW, signH);
    ctx.fillStyle = "#ffff00";
    ctx.font = `bold ${0.8 * bScale}px sans-serif`;
    ctx.fillText("BOILER ROOM", signX + 0.2 * bScale, signY + 1 * bScale);
    // Boiler pic (simplistic circle+rect)
    ctx.beginPath();
    ctx.arc(signX + signW/2, signY + 2.2*bScale, 0.5*bScale, 0, Math.PI*2);
    ctx.fill();

    // Insulated pipes on the ceiling (left)
    ctx.fillStyle = "#dcdcdc";
    ctx.fillRect(doorX - 20 * bScale, 0, 5 * bScale, doorY);

    // Equipment on left: Emergency kit, Fire Extinguisher, Log books
    // Fire Extinguisher (Red cylinder)
    ctx.fillStyle = "#ff0000";
    ctx.fillRect(doorX - 5 * bScale, doorY + doorH - 5 * bScale, 1.5 * bScale, 4 * bScale);

    // Vent on the left
    const ventW = 5 * bScale;
    const ventH = 5 * bScale;
    const ventX = doorX - 7 * bScale;
    const ventY = doorY + 5 * bScale;
    ctx.fillStyle = "#333333";
    ctx.fillRect(ventX, ventY, ventW, ventH);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.5;
    for (let v = 0; v < ventH; v += 1 * bScale) {
        ctx.beginPath();
        ctx.moveTo(ventX, ventY + v);
        ctx.lineTo(ventX + ventW, ventY + v - 0.5*bScale); // Angled 30deg approx
        ctx.stroke();
    }
  }

  // North Wall Doors (Exit back to ramp area)
  if (state.direction === 'North' && state.gridY > 1800) {
    const dist = Math.abs(state.gridY - 2000);
    const scaleExit = 400 / (dist + 50);
    const doorW = 40 * scaleExit;
    const doorH = 20 * scaleExit;
    const doorX = (width / 2) + (10 - state.gridX) * scaleExit;
    const doorY = horizon - doorH;

    ctx.fillStyle = "#333333"; // Heavy duty doors
    ctx.fillRect(doorX, doorY, doorW, doorH);
    
    // Arch design for the landing exit
    ctx.strokeStyle = "indigo";
    ctx.lineWidth = 5 * scaleExit;
    ctx.beginPath();
    ctx.arc(doorX + doorW/2, doorY, doorW/2, Math.PI, 0);
    ctx.stroke();
  }

  // Pillars (Rounded indigo, spaced 50 feet apart)
  ctx.fillStyle = "#4b0082";
  for (let i = 0; i < 5; i++) {
    const x = (i + 1) * (width / 6);
    ctx.beginPath();
    ctx.ellipse(x, horizon, 20, 100, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rug Path
  ctx.fillStyle = "#8b4513"; // Brown rug
  ctx.fillRect(width / 2 - 50, horizon, 100, height - horizon);

  // LED Lights on ceiling
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.arc(i * (width / 10) + 50, 50, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
