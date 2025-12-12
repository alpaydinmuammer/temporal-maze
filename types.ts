export type Coordinate = {
  x: number;
  y: number;
};

export enum WallType {
  STATIC = 'STATIC',
  DYNAMIC = 'DYNAMIC'
}

export interface DynamicWall {
  id: string;
  // The path the wall cycles through.
  // path[0] is position at turn 0, path[1] at turn 1, etc.
  // It loops automatically: path[turn % path.length]
  path: Coordinate[]; 
}

export interface LevelConfig {
  id: number;
  name: string;
  gridSize: number; // Assuming square grid for now
  playerStart: Coordinate;
  goal: Coordinate;
  keyPos: Coordinate;
  energyLimit: number;
  staticWalls: Coordinate[];
  dynamicWalls: DynamicWall[];
  description: string;
}

export enum GameStatus {
  PLAYING = 'PLAYING',
  WON = 'WON',
  LOST_CRUSHED = 'LOST_CRUSHED', // Crushed by a dynamic wall
  LOST_ENERGY = 'LOST_ENERGY',   // Ran out of energy
  LEVEL_COMPLETE = 'LEVEL_COMPLETE'
}