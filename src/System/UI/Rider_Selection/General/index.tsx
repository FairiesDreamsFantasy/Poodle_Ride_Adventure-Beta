/**
 * Rider Selection System General Configuration & Options
 */
export interface RiderOption {
  id: 'Fairy-Rider' | 'Philip';
  name: string;
  description: string;
  poodlePartner: string;
}

export const RIDER_OPTIONS: RiderOption[] = [
  {
    id: 'Fairy-Rider',
    name: 'Fairy-Rider',
    description: 'A mystical fairy explorer who rides Abigay Rose Kone, the massive white poodle.',
    poodlePartner: 'Abigay Rose Kone'
  },
  {
    id: 'Philip',
    name: 'Philip',
    description: 'A brave adventurer who rides Abigail, the pixelated golden poodle.',
    poodlePartner: 'Abigail Marigold Kenatta'
  }
];

export const Rider_Selection_General = {
  getRider(id: 'Fairy-Rider' | 'Philip'): RiderOption {
    return RIDER_OPTIONS.find(r => r.id === id) || RIDER_OPTIONS[0];
  }
};
