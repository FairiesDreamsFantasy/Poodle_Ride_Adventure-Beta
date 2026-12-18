import { EnvironmentalContext } from '../../../General';

/**
 * AI-Driven Reverb Controller
 * Maps environmental context to acoustic profiles.
 */
export const InGame_Sound_ReverbController = {
  getReverbProfileName(ctx: EnvironmentalContext): string {
    // Strategic mapping to reduce hard-coding in the SoundManager
    if (ctx.isOutdoor) {
      if (ctx.area.includes('Forest')) return 'Forests';
      if (ctx.area.includes('Mountain')) return 'Mountains';
      return 'Generic';
    }

    if (ctx.area.includes('Cave')) return 'CaveCities';
    if (ctx.area.includes('Hall')) return 'HallwayHanger';
    if (ctx.area.includes('Corridor') || ctx.area.includes('Stone')) return 'StoneRoomCorridor';
    if (ctx.area.includes('Alley')) return 'Alley';
    if (ctx.area.includes('Parking')) return 'ParkingLot';

    // Default for small indoor rooms
    return 'Generic';
  }
};
