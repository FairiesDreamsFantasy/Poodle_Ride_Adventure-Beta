import { GameState } from '../System/Logic/Engine/GameLogic';

export type CourseArea = 
  | 'AdventurePath' 
  | 'HedgePath' 
  | 'RastafariCave' 
  | 'Overpass' 
  | 'Suburb' 
  | 'OpenTrench' 
  | 'FinishLine';

export interface CourseSegment {
  area: CourseArea;
  length: number; // in feet
  description: string;
}

export const ADVENTURE_COURSE: CourseSegment[] = [
  {
    area: 'AdventurePath',
    length: 2 * 5280, // 2 miles
    description: "A 2-mile path starting from the Adventure House. Grassland on the left, houses on the right."
  },
  {
    area: 'HedgePath',
    length: 4 * 5280, // 4 miles
    description: "A 4-mile hedge path with bushes to jump over."
  },
  {
    area: 'RastafariCave',
    length: 8 * 5280, // 8 miles
    description: "An 8-mile indoor cave with white ceramic tiles and art on the walls."
  },
  {
    area: 'Overpass',
    length: 3 * 5280, // 3 miles
    description: "A 3-mile overpass overlooking a farm. Tiled with tracks."
  },
  {
    area: 'Suburb',
    length: 1 * 5280, // 1 mile
    description: "A 1-mile tracked path through a suburb."
  },
  {
    area: 'OpenTrench',
    length: 5 * 5280, // 5 miles
    description: "A 5-mile open trench, 30 feet deep with ceramic bricks."
  }
];

export function getCourseProgress(state: GameState) {
  // In Adventure Path mode, gridY is the distance from the start
  return state.gridY;
}

export function checkCourseTransition(state: GameState): GameState {
  const currentArea = state.area as CourseArea;
  const segmentIndex = ADVENTURE_COURSE.findIndex(s => s.area === currentArea);
  
  if (segmentIndex === -1) return state;
  
  const segment = ADVENTURE_COURSE[segmentIndex];
  if (state.gridY >= segment.length) {
    const nextSegment = ADVENTURE_COURSE[segmentIndex + 1];
    if (nextSegment) {
      return {
        ...state,
        area: nextSegment.area as any,
        gridY: 0, // Reset distance for next segment
        rampStepCount: 0,
        isAdventurePathActive: true
      };
    } else {
      // Finished the course, progress to Level 1
      return {
        ...state,
        level: 1 as any,
        area: 'Soca_Path' as any,
        gridY: 0,
        gridX: 500, // Center of the path
        rampStepCount: 0,
        isAdventurePathActive: false
      };
    }
  }
  
  return state;
}
