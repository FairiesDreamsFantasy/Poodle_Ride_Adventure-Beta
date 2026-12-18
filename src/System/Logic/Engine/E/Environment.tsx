import { GameState } from '../G/GameLogic';
import { drawFoyer } from '../../../../Levels/Level_0/Rasta-Manor/1st_Floor/Foyer/FoyerRenderer';
import { drawCellarRamp, drawCellar } from '../../../../Levels/Level_0/Rasta-Manor/Cellar/B1/CellarRenderer';
import { drawGarden } from '../../../../Levels/Level_0/Rasta-Manor/Garden/GardenRenderer';
import { drawWindowViews } from '../../../../Levels/Level_0/Rasta-Manor/1st_Floor/Foyer/Windows/WindowRenderer';
import { drawFrontPorch } from '../../../../Levels/Level_0/Rasta-Manor/Front_Porch/FrontPorchRenderer';
import { drawBackPorch } from '../../../../Levels/Level_0/Rasta-Manor/Back_Porch/BackPorchRenderer';
import { drawSidewalk } from '../../../../World/Cities/City_parts/Sidewalk/SidewalkRenderer';
import { drawStreet } from '../../../../World/Cities/City_parts/Street/StreetRenderer';
import { drawAdventureHouse } from '../../../../Levels/Level_0/Adventure_House/AdventureHouseRenderer';
import { drawAllisonsManorPorch } from '../../../../Level_1/Allisons_Manor/Manor/Porch/PorchRenderer';

export function drawEnvironment(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  switch (state.area) {
    case 'Foyer':
      drawFoyer(ctx, width, height, state, time);
      break;
    case 'CellarRamp':
      drawCellarRamp(ctx, width, height, state, time);
      break;
    case 'Cellar':
      drawCellar(ctx, width, height, state, time);
      break;
    case 'Garden':
      drawGarden(ctx, width, height, state, time);
      break;
    case 'FrontPorch':
      drawFrontPorch(ctx, width, height, state, time);
      break;
    case 'BackPorch':
      drawBackPorch(ctx, width, height, state, time);
      break;
    case 'AllisonsPorch':
      drawAllisonsManorPorch(ctx, width, height, state, time);
      break;
    case 'Sidewalk':
      drawSidewalk(ctx, width, height, state, time);
      break;
    case 'Street':
      drawStreet(ctx, width, height, state, time);
      break;
    case 'AdventureHouseFoyer':
    case 'AdventureHouseHallway':
    case 'AdventureHouseTeaRoom':
      drawAdventureHouse(ctx, width, height, state, time);
      break;
    case 'AdventurePath':
      drawGarden(ctx, width, height, state, time); // Placeholder for adventure path
      break;
    default:
      drawGarden(ctx, width, height, state, time);
  }
}

export { drawFoyer, drawGarden, drawWindowViews, drawFrontPorch, drawBackPorch, drawSidewalk, drawStreet, drawAdventureHouse };
