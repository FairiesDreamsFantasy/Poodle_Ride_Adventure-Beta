import { GameState } from '../../Logic/Core/Types';

/**
 * Announcement Flags Algorithm
 * Prevents repetitive screen-reader announcements for areas, ramps, and landings.
 */
export const checkAnnouncementFlags = (state: GameState, area: string, x: number, y: number): Partial<GameState> => {
  const updates: Partial<GameState> = {};

  // Foyer Southwest Rectangle
  if (area === 'Foyer' && x <= 20 && y <= 1320) {
    if (!state.hasAnnouncedSouthwestRectangle) {
      updates.hasAnnouncedSouthwestRectangle = true;
    }
  }

  // Lobby Southwest Stairway and Ramps Entry (Announce once per session)
  if (area === 'LobbyStairwayAndRamps' && x <= 220 && y >= 950) {
    if (!state.hasAnnouncedSouthwestStairwayEntry) {
      updates.hasAnnouncedSouthwestStairwayEntry = true;
    }
  }

  // Meditation Hall Landings
  if (area === 'MeditationHall' && x <= 20 && y >= 180 && y <= 200) {
    if (!state.hasAnnouncedMeditationRampLanding) {
      updates.hasAnnouncedMeditationRampLanding = true;
    }
  }
  
  if (area === 'MeditationHall' && x <= 20 && y <= 140) {
    if (!state.hasAnnouncedMeditationSkyLanding) {
      updates.hasAnnouncedMeditationSkyLanding = true;
    }
  }

  // Elevated Path - Keep these as they are since they are progressive
  if (area === 'ElevatedPath') {
    if (y < 50 && !state.hasAnnouncedElevatedPathEntry) updates.hasAnnouncedElevatedPathEntry = true;
    if (y >= 450 && y <= 550 && !state.hasAnnouncedElevatedPathHalf1) updates.hasAnnouncedElevatedPathHalf1 = true;
    if (y >= 950 && !state.hasAnnouncedElevatedPathHalf2) updates.hasAnnouncedElevatedPathHalf2 = true;
  }

  // Wind Chimes - Keep it one-time only as requested for key areas
  const inGardenChimes = area === 'Garden' && y > 1600;
  const inMeditationChimes = area === 'MeditationHall' && y < 400;
  if ((inGardenChimes || inMeditationChimes) && !state.hasAnnouncedWindChimes) {
    updates.hasAnnouncedWindChimes = true;
  }

  // Other Landings and Rooms
  if (area === 'Foyer' && x <= 20 && y >= 1320 && y <= 1370) {
    if (!state.hasAnnouncedSkyRampLanding) updates.hasAnnouncedSkyRampLanding = true;
  }

  // Sky Ramp Ascent/Descent Announcements (Triggered when starting movement on ramp)
  if (area === 'Foyer' && x <= 20 && y > 1370 && y < 1920) {
    if (state.direction === 'North' && !state.hasAnnouncedSkyRampDescent) {
      updates.hasAnnouncedSkyRampDescent = true;
    } else if (state.direction === 'South' && !state.hasAnnouncedSkyRampAscent) {
      updates.hasAnnouncedSkyRampAscent = true;
    }
  }

  if (area === 'Cellar' && x <= 20 && y <= 40) {
    if (!state.hasAnnouncedCellarRampLanding) updates.hasAnnouncedCellarRampLanding = true;
  }

  if (area === 'Foyer' && (state.level as any) === 'Sky' && !state.hasAnnouncedPerimeterWalkway) {
    updates.hasAnnouncedPerimeterWalkway = true;
  }

  if (area === 'DishWasherArea' && !state.hasAnnouncedDishWasherRoom) {
    updates.hasAnnouncedDishWasherRoom = true;
  }

  // Ramps
  if (state.doorwayStep === 10) {
    if (area === 'Foyer' && state.level === 'Sky' && !state.hasAnnouncedSkyRampUsed) {
      updates.hasAnnouncedSkyRampUsed = true;
    }
    if (area === 'Cellar' && state.level === 'Cellar' && !state.hasAnnouncedCellarRampUsed) {
      updates.hasAnnouncedCellarRampUsed = true;
    }
  }

  // Lobby transitions to Mezzanine/Cellar
  if (area === 'SouthwestMezzanineStairwayAndRamps' && state.level === 'Sky' && !state.hasAnnouncedLobbyRampRide) {
    updates.hasAnnouncedLobbyRampRide = true;
  }

  // Street Sounds - One-time only to avoid repetition
  const inStreetSoundsZone = area === 'Foyer' && y >= 1600;
  if (inStreetSoundsZone && !state.hasAnnouncedStreetSounds) {
    updates.hasAnnouncedStreetSounds = true;
  }

  // Southeast Coast Warp Room
  if (area === 'SoutheastCoastWarpRoom' && !state.hasAnnouncedSoutheastCoastWarpRoom) {
    updates.hasAnnouncedSoutheastCoastWarpRoom = true;
  }

  return updates;
};
