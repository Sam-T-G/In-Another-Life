export const TILE_SIZE = 32;

export type TileKey = keyof typeof tileCatalog;

export const tileCatalog = {
  grass: { sx: 16, sy: 0, walkable: true },
  tallGrass: { sx: 32, sy: 0, walkable: true },
  path: { sx: 48, sy: 0, walkable: true },
  water: { sx: 64, sy: 0, walkable: false },
  tree: { sx: 80, sy: 0, walkable: false },
  flower: { sx: 96, sy: 0, walkable: true }
} as const;

export const overworldMap: TileKey[][] = [
  [
    'tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree'
  ],
  [
    'tree','grass','grass','grass','flower','grass','grass','grass','grass','grass','grass','grass','grass','flower','grass','grass','grass','grass','grass','tree'
  ],
  [
    'tree','grass','tallGrass','grass','grass','grass','grass','path','path','path','path','path','grass','grass','grass','tallGrass','grass','grass','grass','tree'
  ],
  [
    'tree','grass','tallGrass','grass','water','water','grass','path','grass','grass','grass','path','grass','water','water','grass','grass','flower','grass','tree'
  ],
  [
    'tree','grass','grass','grass','water','water','grass','path','grass','flower','grass','path','grass','water','water','grass','grass','grass','grass','tree'
  ],
  [
    'tree','grass','grass','grass','grass','grass','grass','path','path','path','path','path','grass','grass','grass','grass','tallGrass','grass','grass','tree'
  ],
  [
    'tree','grass','flower','grass','tallGrass','grass','grass','grass','grass','grass','grass','grass','grass','tallGrass','grass','grass','grass','grass','grass','tree'
  ],
  [
    'tree','grass','grass','grass','grass','grass','grass','grass','tallGrass','tallGrass','grass','grass','grass','grass','grass','grass','grass','flower','grass','tree'
  ],
  [
    'tree','grass','grass','flower','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','tallGrass','grass','grass','grass','tree'
  ],
  [
    'tree','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','grass','tree'
  ],
  [
    'tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree','tree'
  ]
];

export const WALKABLE_TILES = new Set(
  Object.entries(tileCatalog)
    .filter(([, tile]) => tile.walkable)
    .map(([key]) => key as TileKey)
);
