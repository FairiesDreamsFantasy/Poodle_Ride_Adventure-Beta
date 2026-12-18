import { GameState } from '../../../System/Logic/Engine/GameLogic';
import { drawFoyer } from './1st_Floor/Foyer/FoyerRenderer';
import { drawRuggedPlayField } from './1st_Floor/Rugged_Play_Field/RuggedPlayFieldRenderer';
import { drawSimulatedGardenArea } from './1st_Floor/Simulated_Garden_Area/SimulatedGardenAreaRenderer';
import { drawMeditationHall } from './1st_Floor/Meditation_Hall/MeditationHallRenderer';
import { drawAnimalRideMeditationRoom } from './1st_Floor/Meditation_Hall/Animal_Ride_Meditation_Room/AnimalRideRenderer';
import { drawCellarRamp, drawCellar } from './Cellar/B1/CellarRenderer';
import { drawGarden } from './Garden/GardenRenderer';
import { drawWindowViews } from './1st_Floor/Foyer/Windows/WindowRenderer';
import { drawFrontPorch } from './Front_Porch/FrontPorchRenderer';
import { drawBackPorch } from './Back_Porch/BackPorchRenderer';
import { drawKitchen } from './1st_Floor/Kitchen/KitchenRenderer';
import { drawDishWasher } from './1st_Floor/Dish_Washer_Area_4_1st_Floor_Kitchen/DishWasherRenderer';
import { drawGrandBallroom } from './1st_Floor/Grand_Ballroom/GrandBallroomRenderer';
import { drawGrandPlayground } from './1st_Floor/The_Grand_Playground/GrandPlaygroundRenderer';
import { drawGrandDiningRoom } from './1st_Floor/Grand_Dining_Room/GrandDiningRoomRenderer';
import { drawWestGrandArcade } from './1st_Floor/West_Grand_Arcade/WestGrandArcadeRenderer';
import { drawEastGrandArcade } from './1st_Floor/East_Grand_Arcade/EastGrandArcadeRenderer';
import { drawLobbyStairwayAndRamps } from './1st_Floor/Lobby_Stairway_and_Ramps_Level/LobbyRenderer';
import { drawManorPath } from './Exterior/ManorPathRenderer';
import { drawGrandGym } from './1st_Floor/The_Grand_Gym/GrandGymRenderer';
import { drawDressageGym } from './1st_Floor/Narrow_Dressage_Gym/DressageGymRenderer';
import { drawWestCommunalSpace } from './Communal_Spaces/WestCommunalSpaceRenderer';
import { drawEastCommunalSpace } from './Communal_Spaces/EastCommunalSpaceRenderer';
import { drawRastaManor2ndFloor } from './2nd_Floor/RastaManor2ndFloorRenderer';
import { drawRastaManor3rdFloor } from './3rd_Floor/RastaManor3rdFloorRenderer';
import { drawMezzanineStairwayAndRamps } from './Mezzanine_For_1st_Floor/Southwest_Stairway_And_Ramps_Mezzanine/MezzanineRenderer';
import { drawSpectatorArea } from './Mezzanine_For_1st_Floor/Spectator_Area/SpectatorAreaRenderer';
import { drawBoilerRoom } from './Cellar/B2/Boiler_Room/BoilerRoomRenderer';
import { drawSidewalk } from '../../../World/Cities/City_parts/Sidewalk/SidewalkRenderer';
import { drawStreet } from '../../../World/Cities/City_parts/Street/StreetRenderer';
import { drawAdventureHouse } from '../../../Level_0/Adventure_House/AdventureHouseRenderer';
import { drawAdventurePath } from '../../../Level_0/Adventure_Path/AdventurePathRenderer';
import { drawPhilipsManorFrontPorch } from '../Philips_Manor/Front_Porch/PhilipsManorFrontPorchRenderer';
import { drawPhilipsManorFoyer } from '../Philips_Manor/Foyer/PhilipsManorFoyerRenderer';
import { drawPhilipsManorIndoorPlayground } from '../Philips_Manor/Indoor_Playground/PhilipsManorIndoorPlaygroundRenderer';
import { drawPhilipsManorLand, drawPhilipsManorOutdoor } from '../Philips_Manor/PhilipsManorEnvironmentRenderer';

import { drawSocaPath } from '../../../Level_1/Allisons_Manor/Soca_Path/SocaPath';
import { drawAllisonsPorch } from '../../Level_1/Allisons_Manor/Manor/Porch/PorchRenderer';
import { drawAllisonsFoyer } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Foyer/FoyerRenderer';
import { drawAllisons2ndFloor } from '../../Level_1/Allisons_Manor/Manor/2nd_Floor/SecondFloorRenderer';
import { drawAllisons3rdFloor } from '../../Level_1/Allisons_Manor/Manor/3rd_Floor/ThirdFloorRenderer';
import { drawAllisonsRooftop } from '../../Level_1/Allisons_Manor/Manor/Garden_Rooftop/RooftopRenderer';
import { drawWesternWarpRoom } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Western_Specific_Warp_Station/WesternWarpRoomRenderer';
import { drawWesternTarsisEffect } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Western_Specific_Warp_Station/WesternTarsisRenderer';
import { drawPablotsFarm } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Western_Specific_Warp_Station/PablotsFarmRenderer';
import { drawPablotsPonyField } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Western_Specific_Warp_Station/PablotsPonyFieldRenderer';
import { renderGardenWarpRoom as drawGardenWarpRoom } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Garden_Specific_Warp_Room/GardenWarpRoomRenderer';
import { renderSoutheastCoastWarpRoom as drawSoutheastWarpRoom } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Southeast_Coast_Warp_Room/SoutheastCoastWarpRoomRenderer';
import { renderFuturisticFrenzy as drawFuturisticFrenzy } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Futuristic_Frenzy/FuturisticFrenzyRenderer';
import { renderBabylonFallen as drawBabylonFallen } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Babylon_Is_Finally_Fallen/BabylonFallenRenderer';
import { drawRestaurant as drawAllisonsRestaurant } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Restaurant-Communal_Dining_Facility/RestaurantRenderer';
import { drawRestaurantOutdoor as drawAllisonsRestaurantOutdoor } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Restaurant-Communal_Dining_Facility/RestaurantOutdoorRenderer';
import { renderMountainsWarpRoom as drawAllisonsMountainsWarpRoom } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Mountains_Specific_Warp_Room/MountainsWarpRoomRenderer';
import { renderAllisonsStore as drawAllisonsStore } from '../../Level_1/Allisons_Manor/Manor/1st_Floor/Allisons_Store/AllisonsStoreRenderer';

export function drawEnvironment(ctx: CanvasRenderingContext2D, width: number, height: number, state: GameState, time: number) {
  switch (state.area) {
    case 'MiniStreet':
      drawStreet(ctx, width, height, state, time);
      break;
    case 'MiniSidewalk':
      drawSidewalk(ctx, width, height, state, time);
      break;
    case 'MiniFrontPorch':
      drawFrontPorch(ctx, width, height, state, time);
      break;
    case 'MiniBackPorch':
      drawBackPorch(ctx, width, height, state, time);
      break;
    case 'MiniGarden':
      drawGarden(ctx, width, height, state, time);
      break;
    case 'MiniWestManorPath':
      drawManorPath(ctx, width, height, state, time, 'West');
      break;
    case 'MiniEastManorPath':
      drawManorPath(ctx, width, height, state, time, 'East');
      break;
    case 'Foyer':
    case 'FoyerWest1':
    case 'FoyerWest2':
    case 'FoyerEast1':
    case 'FoyerEast2':
      drawFoyer(ctx, width, height, state, time);
      break;
    case 'RuggedPlayField':
    case 'RuggedPlayFieldWest1':
    case 'RuggedPlayFieldWest2':
    case 'RuggedPlayFieldEast1':
    case 'RuggedPlayFieldEast2':
      drawRuggedPlayField(ctx, width, height, Math.floor(height * 0.6), state);
      break;
    case 'MeditationHall':
    case 'MeditationHallWest':
    case 'MeditationHallEast':
      drawMeditationHall(ctx, width, height, Math.floor(height * 0.6), state);
      break;
    case 'AnimalRideMeditationRoom':
      drawAnimalRideMeditationRoom(ctx, width, height, Math.floor(height * 0.6), state);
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
    case 'Kitchen':
      drawKitchen(ctx, width, height, state, time);
      break;
    case 'DishWasherArea':
      drawDishWasher(ctx, width, height, state, time);
      break;
    case 'GrandBallroom':
      drawGrandBallroom(ctx, width, height, state, time);
      break;
    case 'TheGrandPlayground':
      drawGrandPlayground(ctx, width, height, state, time);
      break;
    case 'SimulatedGardenArea':
      drawSimulatedGardenArea(ctx, width, height, Math.floor(height * 0.6), state, time);
      break;
    case 'GrandDiningRoom':
    case 'GrandDiningRoomExtra':
    case 'GrandDiningRoomEast':
    case 'RecyclingRoom':
      drawGrandDiningRoom(ctx, width, height, state, time);
      break;
    case 'WestGrandArcade':
      drawWestGrandArcade(ctx, width, height, state, time);
      break;
    case 'EastGrandArcade':
      drawEastGrandArcade(ctx, width, height, state, time);
      break;
    case 'LobbyStairwayAndRamps':
      drawLobbyStairwayAndRamps(ctx, width, height, state, time);
      break;
    case 'SouthwestMezzanineStairwayAndRamps':
      drawMezzanineStairwayAndRamps(ctx, width, height, state, time);
      break;
    case 'SpectatorArea':
      drawSpectatorArea(ctx, width, height, state, time);
      break;
    case 'BoilerRoom':
      drawBoilerRoom(ctx, width, height, state, time);
      break;
    case 'WestManorPath':
      drawManorPath(ctx, width, height, state, time, 'West');
      break;
    case 'EastManorPath':
      drawManorPath(ctx, width, height, state, time, 'East');
      break;
    case 'TheGrandGym':
      drawGrandGym(ctx, width, height, state, time);
      break;
    case 'NarrowDressageGym':
      drawDressageGym(ctx, width, height, state, time);
      break;
    case 'WestCommunalSpace':
      drawWestCommunalSpace(ctx, width, height, state, time);
      break;
    case 'EastCommunalSpace':
      drawEastCommunalSpace(ctx, width, height, state, time);
      break;
    case 'RastaManor2ndFloor':
      drawRastaManor2ndFloor(ctx, width, height, state, time);
      break;
    case 'RastaManor3rdFloor':
      drawRastaManor3rdFloor(ctx, width, height, state, time);
      break;
    case 'RuggedPlayFieldPlaceholderEast':
    case 'ManorTransitionPlaceholder':
      drawFoyer(ctx, width, height, state, time); // Use Foyer as default for placeholders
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
    case 'HedgePath':
    case 'RastafariCave':
    case 'Overpass':
    case 'Suburb':
    case 'OpenTrench':
      drawAdventurePath(ctx, width, height, state, time);
      break;
    case 'PhilipsManorLand':
    case 'PhilipsManorSouthLand':
      drawPhilipsManorLand(ctx, width, height, state);
      break;
    case 'PhilipsManorFrontPorch':
      drawPhilipsManorFrontPorch(ctx, width, height, state);
      break;
    case 'PhilipsManorFoyer':
      drawPhilipsManorFoyer(ctx, width, height, state);
      break;
    case 'PhilipsManorIndoorPlayground':
      drawPhilipsManorIndoorPlayground(ctx, width, height, state);
      break;
    case 'PhilipsManorSidewalk':
    case 'PhilipsManorNorthSidewalk':
    case 'PhilipsManorStreet':
      drawPhilipsManorOutdoor(ctx, width, height, state);
      break;
    case 'Soca_Path':
      drawSocaPath(ctx, width, height, state, time);
      break;
    case 'AllisonsPorch':
      drawAllisonsPorch(ctx, width, height, state, time);
      break;
    case 'AllisonsFoyer':
      drawAllisonsFoyer(ctx, width, height, state, time);
      break;
    case 'AllisonsRestaurant':
      drawAllisonsRestaurant({ ctx, width, height, gameState: state });
      break;
    case 'AllisonsRestaurantOutdoor':
      drawAllisonsRestaurantOutdoor({ ctx, width, height, gameState: state });
      break;
    case 'AllisonsMountainsWarpRoom':
      drawAllisonsMountainsWarpRoom({ ctx, width, height, gameState: state });
      break;
    case 'AllisonsStore':
      drawAllisonsStore({ ctx, width, height, gameState: state });
      break;
    case 'Allisons2ndFloor':
      drawAllisons2ndFloor(ctx, width, height, state, time);
      break;
    case 'Allisons3rdFloor':
      drawAllisons3rdFloor(ctx, width, height, state, time);
      break;
    case 'AllisonsRooftop':
      drawAllisonsRooftop(ctx, width, height, state, time);
      break;
    case 'WesternWarpRoom':
      drawWesternWarpRoom(ctx, width, height, state, time);
      break;
    case 'GardenSpecificWarpRoom':
      drawGardenWarpRoom(ctx, width, height, state, time);
      break;
    case 'SoutheastCoastWarpRoom':
      drawSoutheastWarpRoom(ctx, width, height, state, time);
      break;
    case 'FuturisticFrenzy':
      drawFuturisticFrenzy(ctx, width, height, state, time);
      break;
    case 'BabylonIsFinallyFallen':
      drawBabylonFallen(ctx, width, height, state, time);
      break;
    case 'WesternTarsisEffect':
      drawWesternTarsisEffect(ctx, width, height, state, time);
      break;
    case 'PablotsFarm':
      drawPablotsFarm(ctx, width, height, state, time);
      break;
    case 'PablotsPonyField':
      drawPablotsPonyField(ctx, width, height, state, time);
      break;
    default:
      drawGarden(ctx, width, height, state, time);
  }
}

export { drawFoyer, drawGarden, drawWindowViews, drawFrontPorch, drawBackPorch, drawSidewalk, drawStreet, drawAdventureHouse, drawAdventurePath };
