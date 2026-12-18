/**
 * ABIGAIL PIXELATED ANIMATIONS
 */
export function drawAbigailPixelated(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  time: number
) {
  const PIXEL_SIZE = 6;
  const centerX = width / 2;
  const bottomY = height - 100;
  const scale = 0.8; 
  const bounce = Math.sin(time * 4) * 4;
  const totalYOffset = bounce;

  ctx.save();
  
  const drawPixelRect = (x: number, y: number, w: number, h: number, color: string) => {
    const rx = Math.floor((centerX + x) / PIXEL_SIZE) * PIXEL_SIZE;
    const ry = Math.floor((bottomY + y + totalYOffset) / PIXEL_SIZE) * PIXEL_SIZE;
    const rw = Math.floor(w / PIXEL_SIZE) * PIXEL_SIZE;
    const rh = Math.floor(h / PIXEL_SIZE) * PIXEL_SIZE;
    ctx.fillStyle = color;
    ctx.fillRect(rx, ry, rw, rh);
  };

  const drawPixelCircle = (x: number, y: number, r: number, color: string) => {
    const rx = Math.floor((centerX + x) / PIXEL_SIZE) * PIXEL_SIZE;
    const ry = Math.floor((bottomY + y + totalYOffset) / PIXEL_SIZE) * PIXEL_SIZE;
    const diameter = Math.floor((r * 2) / PIXEL_SIZE) * PIXEL_SIZE;
    ctx.fillStyle = color;
    ctx.fillRect(rx - diameter/2, ry - diameter/2, diameter, diameter);
  };

  drawPixelCircle(0, -30, 70 * scale, "#ffffff");
  drawPixelCircle(0, -100, 80 * scale, "#ffffff");
  drawPixelRect(-40 * scale, -80 * scale, 80 * scale, 60 * scale, "#f0f0f0");
  drawPixelRect(-25 * scale, -220 * scale, 50 * scale, 120 * scale, "#ffffff");
  drawPixelCircle(0, -230 * scale, 65 * scale, "#ffffff");
  drawPixelCircle(-70 * scale, -220 * scale, 45 * scale, "#ffffff");
  drawPixelCircle(70 * scale, -220 * scale, 45 * scale, "#ffffff");
  drawPixelCircle(0, -210 * scale, 10 * scale, "#ff69b4"); 
  drawPixelCircle(-2, -212 * scale, 3 * scale, "#ffffff"); 
  drawPixelRect(-20 * scale, -240 * scale, PIXEL_SIZE * 2, PIXEL_SIZE * 2, "#0000ff");
  drawPixelRect(15 * scale, -240 * scale, PIXEL_SIZE * 2, PIXEL_SIZE * 2, "#0000ff");

  ctx.restore();
}

export function drawAbigailPOV(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLeaning: boolean,
  time: number
) {
  const PIXEL_SIZE = 8;
  const centerX = width / 2;
  const centerY = height - 150;
  const bounce = Math.sin(time * 4) * 4;
  const totalYOffset = bounce;

  const drawPixelRect = (x: number, y: number, w: number, h: number, color: string) => {
    const rx = Math.floor((centerX + x) / PIXEL_SIZE) * PIXEL_SIZE;
    const ry = Math.floor((centerY + y + totalYOffset) / PIXEL_SIZE) * PIXEL_SIZE;
    ctx.fillStyle = color;
    ctx.fillRect(rx, ry, Math.floor(w/PIXEL_SIZE)*PIXEL_SIZE, Math.floor(h/PIXEL_SIZE)*PIXEL_SIZE);
  };

  drawPixelRect(-80, -150, 160, 160, "#ffffff");
  drawPixelRect(-130, -120, 50, 120, "#eeeeee");
  drawPixelRect(80, -120, 50, 120, "#eeeeee");
  drawPixelRect(-15, -100, 30, 20, "#ff69b4");
  drawPixelRect(-5, -105, 10, 5, "#ffffff");
}
