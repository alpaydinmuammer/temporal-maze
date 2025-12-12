import { LevelConfig, DynamicWall } from './types';

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: "PROTOKOL BAŞLANGICI",
    description: "Duvar hareketlerini analiz et. Geleceği gör.",
    gridSize: 5,
    energyLimit: 15,
    playerStart: { x: 0, y: 4 },
    goal: { x: 4, y: 0 },
    keyPos: { x: 2, y: 2 },
    staticWalls: [
      { x: 1, y: 1 }, { x: 3, y: 3 }, { x: 1, y: 3 }
    ],
    dynamicWalls: [
      {
        id: 'w1',
        // Moving Horizontal Bar: Left <-> Right (faster)
        path: [
          { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 3, y: 2 }, { x: 2, y: 2 }, { x: 2, y: 1 }
        ]
      },
      {
        id: 'v1',
        // Vertical Patroller
        path: [
          { x: 3, y: 4 }, { x: 2, y: 4 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 3, y: 4 }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "ÇAPRAZ ATEŞ",
    description: "Kesişen yollar. Anahtarı almadan çıkış açılmaz.",
    gridSize: 5,
    energyLimit: 18,
    playerStart: { x: 0, y: 0 },
    goal: { x: 4, y: 4 },
    keyPos: { x: 4, y: 0 },
    staticWalls: [
      { x: 2, y: 2 }, { x: 1, y: 4 }
    ],
    dynamicWalls: [
      {
        id: 'v1',
        // Vertical Patroller (faster)
        path: [
          { x: 3, y: 0 }, { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }, { x: 3, y: 3 }, { x: 3, y: 2 }, { x: 3, y: 1 }
        ]
      },
      {
        id: 'h1',
        // Horizontal Patroller (faster)
        path: [
          { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }, { x: 2, y: 3 }, { x: 1, y: 3 }
        ]
      },
      {
        id: 'diagonal',
        // Diagonal Hunter
        path: [
          { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "ZAMAN SIKIŞMASI",
    description: "Enerji kritik seviyede. Gereksiz hamle yapma.",
    gridSize: 6,
    energyLimit: 22,
    playerStart: { x: 2, y: 5 },
    goal: { x: 3, y: 0 },
    keyPos: { x: 0, y: 0 },
    staticWalls: [
      { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 3 } // Central block
    ],
    dynamicWalls: [
      {
        id: 'orbit1',
        // Orbiting the center block counter-clockwise
        path: [
          { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 1, y: 3 }, { x: 1, y: 4 },
          { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 4, y: 3 },
          { x: 4, y: 2 }, { x: 4, y: 1 }, { x: 3, y: 1 }, { x: 2, y: 1 }
        ]
      },
      {
        id: 'orbit2',
        // Orbiting clockwise (opposite direction)
        path: [
          { x: 4, y: 1 }, { x: 3, y: 1 }, { x: 2, y: 1 }, { x: 1, y: 1 },
          { x: 1, y: 2 }, { x: 1, y: 3 }, { x: 1, y: 4 }, { x: 2, y: 4 },
          { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 4, y: 3 }, { x: 4, y: 2 }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "PRESLER",
    description: "Dikkat et. Duvarlar üzerine yürüyebilir.",
    gridSize: 5,
    energyLimit: 25,
    playerStart: { x: 2, y: 2 },
    goal: { x: 2, y: 0 },
    keyPos: { x: 2, y: 4 },
    staticWalls: [],
    dynamicWalls: [
      // Two walls closing in horizontally
      {
        id: 'left_press',
        path: [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 0, y: 2 }]
      },
      {
        id: 'right_press',
        path: [{ x: 4, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }]
      },
      // Two walls closing in vertically
      {
        id: 'top_press',
        path: [{ x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 0 }]
      },
      {
        id: 'bot_press',
        path: [{ x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 3 }]
      },
      // Diagonal pressers
      {
        id: 'diag1',
        path: [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 0 }]
      },
      {
        id: 'diag2',
        path: [{ x: 4, y: 4 }, { x: 3, y: 3 }, { x: 4, y: 4 }]
      }
    ]
  },
  {
    id: 5,
    name: "DÖNGÜ PARADOKSU",
    description: "Önizleme modunu kullanmadan geçilemez.",
    gridSize: 6,
    energyLimit: 30,
    playerStart: { x: 0, y: 0 },
    goal: { x: 5, y: 5 },
    keyPos: { x: 0, y: 5 },
    staticWalls: [
      { x: 1, y: 1 }, { x: 3, y: 1 }, { x: 5, y: 1 },
      { x: 0, y: 3 }, { x: 2, y: 3 }, { x: 4, y: 3 }
    ],
    dynamicWalls: [
      // A complex wave pattern requiring waiting (faster)
      {
        id: 'wave1',
        path: [{ x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 4 }, { x: 0, y: 2 }]
      },
      {
        id: 'wave2',
        path: [{ x: 5, y: 3 }, { x: 5, y: 4 }, { x: 5, y: 5 }, { x: 5, y: 4 }]
      },
      {
        id: 'blocker',
        path: [{ x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }, { x: 3, y: 2 }]
      },
      {
        id: 'sniper',
        // Teleports around (more aggressive)
        path: [{ x: 5, y: 0 }, { x: 4, y: 1 }, { x: 5, y: 2 }, { x: 4, y: 3 }, { x: 5, y: 4 }, { x: 4, y: 5 }]
      },
      {
        id: 'hunter',
        // Chases player zone
        path: [{ x: 1, y: 2 }, { x: 2, y: 1 }, { x: 3, y: 0 }, { x: 4, y: 0 }, { x: 3, y: 1 }, { x: 2, y: 2 }]
      }
    ]
  },
  {
    id: 6,
    name: "LABIRENT",
    description: "Dar koridorlar. Duvarlar her yerde.",
    gridSize: 7,
    energyLimit: 35,
    playerStart: { x: 0, y: 0 },
    goal: { x: 6, y: 6 },
    keyPos: { x: 3, y: 3 },
    staticWalls: [
      { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 },
      { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 4 }, { x: 3, y: 5 },
      { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }
    ],
    dynamicWalls: [
      {
        id: 'corridor1',
        path: [{ x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }, { x: 2, y: 2 }, { x: 2, y: 1 }]
      },
      {
        id: 'corridor2',
        path: [{ x: 4, y: 6 }, { x: 4, y: 5 }, { x: 4, y: 4 }, { x: 4, y: 3 }, { x: 4, y: 4 }, { x: 4, y: 5 }]
      },
      {
        id: 'sweeper',
        path: [{ x: 0, y: 4 }, { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 3, y: 4 }, { x: 2, y: 4 }, { x: 1, y: 4 }]
      },
      {
        id: 'center_guard',
        path: [{ x: 3, y: 3 }, { x: 4, y: 3 }, { x: 4, y: 2 }, { x: 3, y: 2 }]
      }
    ]
  },
  {
    id: 7,
    name: "ÇAPRAZ ATEŞ 2.0",
    description: "Gelişmiş taktikler gerekli. Zamanlama her şey.",
    gridSize: 6,
    energyLimit: 32,
    playerStart: { x: 0, y: 5 },
    goal: { x: 5, y: 0 },
    keyPos: { x: 5, y: 5 },
    staticWalls: [
      { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 3 }
    ],
    dynamicWalls: [
      {
        id: 'diag1',
        path: [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }, { x: 1, y: 1 }]
      },
      {
        id: 'diag2',
        path: [{ x: 5, y: 5 }, { x: 4, y: 4 }, { x: 3, y: 3 }, { x: 4, y: 4 }]
      },
      {
        id: 'cross_h',
        path: [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 }, { x: 4, y: 2 }, { x: 1, y: 2 }]
      },
      {
        id: 'cross_v',
        path: [{ x: 2, y: 0 }, { x: 2, y: 1 }, { x: 2, y: 4 }, { x: 2, y: 5 }, { x: 2, y: 4 }, { x: 2, y: 1 }]
      },
      {
        id: 'roamer',
        path: [{ x: 1, y: 3 }, { x: 3, y: 1 }, { x: 4, y: 3 }, { x: 3, y: 4 }]
      }
    ]
  },
  {
    id: 8,
    name: "KAOS ODASI",
    description: "Düzen yok. Sadece hayatta kalma içgüdüsü.",
    gridSize: 7,
    energyLimit: 40,
    playerStart: { x: 3, y: 3 },
    goal: { x: 0, y: 0 },
    keyPos: { x: 6, y: 6 },
    staticWalls: [
      { x: 1, y: 1 }, { x: 5, y: 1 }, { x: 1, y: 5 }, { x: 5, y: 5 }
    ],
    dynamicWalls: [
      {
        id: 'chaos1',
        path: [{ x: 0, y: 1 }, { x: 2, y: 0 }, { x: 4, y: 1 }, { x: 6, y: 0 }, { x: 4, y: 1 }, { x: 2, y: 0 }]
      },
      {
        id: 'chaos2',
        path: [{ x: 0, y: 6 }, { x: 2, y: 5 }, { x: 4, y: 6 }, { x: 6, y: 5 }, { x: 4, y: 6 }, { x: 2, y: 5 }]
      },
      {
        id: 'chaos3',
        path: [{ x: 1, y: 0 }, { x: 0, y: 2 }, { x: 1, y: 4 }, { x: 0, y: 6 }, { x: 1, y: 4 }, { x: 0, y: 2 }]
      },
      {
        id: 'chaos4',
        path: [{ x: 6, y: 1 }, { x: 5, y: 3 }, { x: 6, y: 5 }, { x: 5, y: 3 }]
      },
      {
        id: 'center_spinner',
        path: [
          { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }, { x: 4, y: 3 },
          { x: 4, y: 4 }, { x: 3, y: 4 }, { x: 2, y: 4 }, { x: 2, y: 3 }
        ]
      },
      {
        id: 'random_jumper',
        path: [{ x: 0, y: 3 }, { x: 3, y: 0 }, { x: 6, y: 3 }, { x: 3, y: 6 }]
      }
    ]
  },
  {
    id: 9,
    name: "ZAMAN TÜNELI",
    description: "Geçmiş ve gelecek iç içe. Önizleme zorunlu.",
    gridSize: 8,
    energyLimit: 45,
    playerStart: { x: 0, y: 7 },
    goal: { x: 7, y: 0 },
    keyPos: { x: 0, y: 0 },
    staticWalls: [
      { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 },
      { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 }
    ],
    dynamicWalls: [
      {
        id: 'tunnel1',
        path: [
          { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 1, y: 3 },
          { x: 1, y: 4 }, { x: 1, y: 5 }, { x: 1, y: 6 }, { x: 1, y: 7 },
          { x: 1, y: 6 }, { x: 1, y: 5 }, { x: 1, y: 4 }, { x: 1, y: 3 },
          { x: 1, y: 2 }, { x: 1, y: 1 }
        ]
      },
      {
        id: 'tunnel2',
        path: [
          { x: 6, y: 7 }, { x: 6, y: 6 }, { x: 6, y: 5 }, { x: 6, y: 4 },
          { x: 6, y: 3 }, { x: 6, y: 2 }, { x: 6, y: 1 }, { x: 6, y: 0 },
          { x: 6, y: 1 }, { x: 6, y: 2 }, { x: 6, y: 3 }, { x: 6, y: 4 },
          { x: 6, y: 5 }, { x: 6, y: 6 }
        ]
      },
      {
        id: 'horizontal_wave',
        path: [
          { x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 },
          { x: 4, y: 3 }, { x: 5, y: 3 }, { x: 6, y: 3 }, { x: 7, y: 3 },
          { x: 6, y: 3 }, { x: 5, y: 3 }, { x: 4, y: 3 }, { x: 3, y: 3 },
          { x: 2, y: 3 }, { x: 1, y: 3 }
        ]
      },
      {
        id: 'diagonal_sweep1',
        path: [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 3, y: 3 }, { x: 2, y: 2 }, { x: 1, y: 1 }]
      },
      {
        id: 'diagonal_sweep2',
        path: [{ x: 7, y: 7 }, { x: 6, y: 6 }, { x: 5, y: 5 }, { x: 4, y: 4 }, { x: 3, y: 3 }, { x: 4, y: 4 }, { x: 5, y: 5 }, { x: 6, y: 6 }]
      }
    ]
  },
  {
    id: 10,
    name: "ARMAGEDDON",
    description: "Son test. Tüm yeteneklerini kullan.",
    gridSize: 8,
    energyLimit: 50,
    playerStart: { x: 4, y: 4 },
    goal: { x: 7, y: 7 },
    keyPos: { x: 0, y: 0 },
    staticWalls: [
      { x: 2, y: 2 }, { x: 3, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 },
      { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 5 },
      { x: 2, y: 3 }, { x: 2, y: 4 }, { x: 5, y: 3 }, { x: 5, y: 4 }
    ],
    dynamicWalls: [
      {
        id: 'mega_orbit',
        path: [
          { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }, { x: 0, y: 4 }, { x: 0, y: 5 }, { x: 0, y: 6 },
          { x: 1, y: 6 }, { x: 2, y: 6 }, { x: 3, y: 6 }, { x: 4, y: 6 }, { x: 5, y: 6 }, { x: 6, y: 6 },
          { x: 6, y: 5 }, { x: 6, y: 4 }, { x: 6, y: 3 }, { x: 6, y: 2 }, { x: 6, y: 1 }, { x: 6, y: 0 },
          { x: 5, y: 0 }, { x: 4, y: 0 }, { x: 3, y: 0 }, { x: 2, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 0 }
        ]
      },
      {
        id: 'counter_orbit',
        path: [
          { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 },
          { x: 6, y: 2 }, { x: 6, y: 3 }, { x: 6, y: 4 }, { x: 6, y: 5 }, { x: 6, y: 6 }, { x: 6, y: 7 },
          { x: 5, y: 7 }, { x: 4, y: 7 }, { x: 3, y: 7 }, { x: 2, y: 7 }, { x: 1, y: 7 }, { x: 0, y: 7 },
          { x: 0, y: 6 }, { x: 0, y: 5 }, { x: 0, y: 4 }, { x: 0, y: 3 }, { x: 0, y: 2 }, { x: 0, y: 1 }
        ]
      },
      {
        id: 'cross_killer_h',
        path: [{ x: 0, y: 4 }, { x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 }, { x: 7, y: 4 }]
      },
      {
        id: 'cross_killer_v',
        path: [{ x: 4, y: 0 }, { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 4, y: 3 }, { x: 4, y: 4 }, { x: 4, y: 5 }, { x: 4, y: 6 }, { x: 4, y: 7 }]
      },
      {
        id: 'corner_hunter1',
        path: [{ x: 1, y: 1 }, { x: 0, y: 1 }, { x: 1, y: 0 }, { x: 1, y: 1 }]
      },
      {
        id: 'corner_hunter2',
        path: [{ x: 6, y: 1 }, { x: 7, y: 1 }, { x: 7, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 1 }]
      },
      {
        id: 'corner_hunter3',
        path: [{ x: 1, y: 6 }, { x: 0, y: 6 }, { x: 0, y: 7 }, { x: 1, y: 7 }, { x: 1, y: 6 }]
      },
      {
        id: 'center_chaos',
        path: [{ x: 3, y: 3 }, { x: 4, y: 3 }, { x: 4, y: 4 }, { x: 3, y: 4 }]
      }
    ]
  }
];