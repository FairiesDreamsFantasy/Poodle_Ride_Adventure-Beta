/**
 * In-Game AI General Types and Interfaces
 */

export interface EnvironmentalContext {
  area: string;
  level: string;
  hour: number;
  isOutdoor: boolean;
  isEnclosed: boolean; // e.g. a small room vs a large hall
}

export interface AIResponse {
  confidence: number;
  lastUpdated: number;
}

export const InGameAI_General = {
  createDefaultContext(): EnvironmentalContext {
    return {
      area: 'Foyer',
      level: 'Floor',
      hour: 12,
      isOutdoor: false,
      isEnclosed: true
    };
  }
};
