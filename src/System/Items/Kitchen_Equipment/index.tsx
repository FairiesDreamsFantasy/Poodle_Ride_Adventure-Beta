/**
 * KITCHEN EQUIPMENT RENDERERS
 * Scientific Extraction from KitchenRenderer.tsx
 */

export function drawOven(ctx: CanvasRenderingContext2D, x: number, y: number, isNight: boolean) {
  ctx.fillStyle = "#222222";
  ctx.fillRect(x, y, 100, 120);
  ctx.fillStyle = "#444444";
  ctx.fillRect(x + 10, y + 10, 80, 40); // Oven window
}

export function drawCookingRange(ctx: CanvasRenderingContext2D, x: number, y: number, isNight: boolean) {
  ctx.fillStyle = "#333333";
  ctx.fillRect(x, y, 200, 100);
  ctx.fillStyle = "#ff4500"; // Burners
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x + 40 + i * 40, y + 10, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawCommercialSink(ctx: CanvasRenderingContext2D, x: number, y: number, isNight: boolean) {
  ctx.fillStyle = "#aaaaaa";
  ctx.fillRect(x, y, 150, 60);
  ctx.fillStyle = "#888888";
  ctx.fillRect(x + 10, y + 10, 60, 40);
  ctx.fillRect(x + 80, y + 10, 60, 40);
}

export function drawWalkInFreezer(ctx: CanvasRenderingContext2D, x: number, y: number, isNight: boolean) {
  ctx.fillStyle = "#dddddd";
  ctx.fillRect(x, y, 80, 200);
  ctx.strokeStyle = "#999999";
  ctx.strokeRect(x, y, 80, 200);
}

export function drawFoodCart(ctx: CanvasRenderingContext2D, x: number, y: number, isNight: boolean) {
  ctx.fillStyle = "#555555";
  ctx.fillRect(x, y, 60, 80);
  ctx.fillStyle = "#000000";
  ctx.beginPath(); ctx.arc(x + 10, y + 85, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 50, y + 85, 5, 0, Math.PI * 2); ctx.fill();
}
