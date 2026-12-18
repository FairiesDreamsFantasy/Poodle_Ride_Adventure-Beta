import { Direction } from '../../System/Logic/Engine/GameLogic';

export interface PathSegment {
  name: string;
  length: number; // in feet
  width: number; // in feet
  canTurn: boolean;
  canJump: boolean;
  surface: 'Soft' | 'Hard' | 'Mixed';
  isIndoors: boolean;
  lighting: 'Normal' | 'Glow';
  texture: string;
  barriers: boolean;
  obstacles: ObstacleDef[];
}

export interface ObstacleDef {
  type: 'Bush' | 'Rock' | 'Wheat';
  distance: number; // from start of segment
  height: number;
  points: number;
  penalty?: number; // in seconds
}

export const ADVENTURE_PATH_LEVEL_0: PathSegment[] = [
  {
    name: "Outside Path",
    length: 700,
    width: 20,
    canTurn: false,
    canJump: true,
    surface: 'Mixed',
    isIndoors: false,
    lighting: 'Normal',
    texture: 'White continuous lines',
    barriers: true,
    obstacles: []
  },
  {
    name: "Hedge Path",
    length: 21120, // 4 miles in feet
    width: 20,
    canTurn: false,
    canJump: true,
    surface: 'Soft',
    isIndoors: false,
    lighting: 'Glow',
    texture: 'Green grass',
    barriers: true,
    obstacles: Array.from({ length: 22 }, (_, i) => ({
      type: 'Bush',
      distance: (i + 1) * 800 * 3.28084, // 800 meters converted to feet
      height: 2,
      points: 10
    }))
  },
  {
    name: "Rastafari Cave",
    length: 400,
    width: 40,
    canTurn: false,
    canJump: true,
    surface: 'Hard',
    isIndoors: true,
    lighting: 'Glow',
    texture: 'White ceramic tile',
    barriers: true,
    obstacles: [
      { type: 'Rock', distance: 100, height: 3, points: 20 },
      { type: 'Rock', distance: 300, height: 3, points: 20 }
    ]
  },
  {
    name: "Overpass",
    length: 500,
    width: 20,
    canTurn: false,
    canJump: true,
    surface: 'Hard',
    isIndoors: false,
    lighting: 'Normal',
    texture: 'Tiled with tracks',
    barriers: true,
    obstacles: [
      { type: 'Wheat', distance: 250, height: 1, points: 5, penalty: 12 }
    ]
  },
  {
    name: "Suburb",
    length: 500,
    width: 20,
    canTurn: false,
    canJump: true,
    surface: 'Hard',
    isIndoors: false,
    lighting: 'Normal',
    texture: 'Tracked path',
    barriers: true,
    obstacles: []
  },
  {
    name: "Open Trench",
    length: 800,
    width: 20,
    canTurn: false,
    canJump: true,
    surface: 'Hard',
    isIndoors: false,
    lighting: 'Normal',
    texture: 'Ceramic bricks',
    barriers: true,
    obstacles: []
  }
];

export const getBushDistance = (algorithm: number) => {
  return algorithm * 3.28084; // meters to feet
};
