import { GameState } from '../../../../System/Logic/Engine/GameLogic';
import { drawMiniManor, drawEastHouse, drawWestHouse } from '../../../../Levels/Level_0/Rasta-Manor/Exterior/MiniManorRenderer';

/**
 * SIDEWALK RENDERER
 */
export function drawSidewalk(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  const horizon = height / 2;
  const isNight = state.lightingMode === 'Night';

  ctx.save();
  // Red brick sidewalk
  ctx.fillStyle = isNight ? '#331111' : '#8b4513';
  ctx.fillRect(0, horizon, width, height - horizon);
  
  // Sky
  ctx.fillStyle = isNight ? '#000011' : '#87ceeb';
  ctx.fillRect(0, 0, width, horizon);

  // Distant views of Manor and Houses
  const scale = 0.5;
  const manorX = width / 2;
  const streetOffset = 100 * scale;

  // Rasta-Manor (Mini)
  drawMiniManor(ctx, manorX, horizon, scale, time);

  // East House (Red House)
  drawEastHouse(ctx, manorX + 300 * scale, horizon, scale);

  // West House
  drawWestHouse(ctx, manorX - 300 * scale, horizon, scale);

  ctx.restore();
}
