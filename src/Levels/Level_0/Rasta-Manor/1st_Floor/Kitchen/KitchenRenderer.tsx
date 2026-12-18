import { GameState } from '../../../../../System/Logic/Engine/GameLogic';
import { drawKitchenCook, drawKitchenStaff } from '../../../../../Characters/Kitchen_Staff';
import { 
  drawOven, drawCookingRange, drawCommercialSink, 
  drawWalkInFreezer, drawFoodCart 
} from '../../../../../System/Items/Kitchen_Equipment';

export function drawKitchen(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';

  ctx.save();
  
  // Floor (Non-slip ceramic tiles)
  ctx.fillStyle = isNight ? '#444444' : '#888888';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Grid lines for tiles
  ctx.strokeStyle = "rgba(0,0,0,0.1)";
  ctx.lineWidth = 1;
  for (let i = 0; i < width; i += 50) {
    ctx.beginPath(); ctx.moveTo(i, horizon); ctx.lineTo(i, height); ctx.stroke();
  }
  for (let i = horizon; i < height; i += 50) {
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
  }

  // Walls (Fire-resistant)
  ctx.fillStyle = isNight ? '#333333' : '#666666';
  ctx.fillRect(0, 0, width, horizon);

  // Equipment using extracted renderers
  drawOven(ctx, width * 0.1, horizon - 150, isNight);
  drawCookingRange(ctx, width * 0.4, horizon - 100, isNight);
  drawCommercialSink(ctx, width * 0.7, horizon - 80, isNight);
  drawWalkInFreezer(ctx, width * 0.05, horizon - 200, isNight);
  drawFoodCart(ctx, width * 0.3, height - 100, isNight);

  // --- Render Kitchen Staff ---
  const cookPositions = [
    { x: 150, y: 520 }, { x: 250, y: 540 },
    { x: 400, y: 560 }, { x: 500, y: 580 }, { x: 600, y: 530 },
    { x: 450, y: 550 }, { x: 550, y: 570 }, { x: 200, y: 590 }
  ];
  
  cookPositions.forEach((pos, i) => {
    drawKitchenCook(ctx, pos.x, pos.y, 0.8, time + i * 100);
  });

  const staffPositions = [
    { x: 750, y: 550 }, { x: 800, y: 600 }, { x: 850, y: 580 },
    { x: 100, y: 550 }, { x: 150, y: 530 },
    { x: 320, y: 850 }, { x: 380, y: 880 },
    { x: 700, y: 800 }, { x: 200, y: 820 }, { x: 500, y: 750 },
    { x: 900, y: 900 }, { x: 100, y: 920 }, { x: 600, y: 910 }, { x: 800, y: 850 }
  ];

  staffPositions.forEach((pos, i) => {
    drawKitchenStaff(ctx, pos.x, pos.y, 0.7, time + i * 200);
  });

  ctx.restore();
}
