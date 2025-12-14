// Dungeon map with winding corridors
export const dungeonMap = {
    width: 20,
    height: 15,
    tileSize: 32,

    // 0 = Void/Floor (Passable if grounded), 1 = Wall (Collision), 2 = Floor
    // NOTE: In this game's TileMap:
    // 7 = Wall/Rock
    // 2 = Dark Grass/Floor (Passable)
    // 3 = Stone Path

    // We will use: 7 for Walls, 3 for Floor

    // Map Design (20x15):
    // WWWWWWWWWWWWWWWWWWWW
    // W S  W      W      W  (S = Start)
    // W    W      W      W
    // W    W  WWWWWWWWW  W
    // W    W  W          W
    // WWWWWW  W  WWWWWWWWW
    // W       W  W       W
    // W  WWWWWW  W       W
    // W  W       W  W    W
    // W  W  WWWWWW  W    W
    // W  W  W    W  W    W
    // W  W  W G  W  W  T W  (G = Gate, T = Target/Exit)
    // W  W  W    W  W    W
    // W               X  W  (X = Switch location)
    // WWWWWWWWWWWWWWWWWWWW

    ground: [
        // Row 0
        7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7,
        // Row 1 (Start at 1,1)
        7, 3, 3, 7, 3, 3, 3, 3, 3, 7, 3, 3, 3, 3, 3, 3, 7, 3, 3, 7,
        // Row 2
        7, 3, 3, 7, 3, 3, 3, 3, 3, 7, 3, 3, 3, 3, 3, 3, 7, 3, 3, 7,
        // Row 3 (First bend)
        7, 3, 3, 7, 3, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 3, 7, 3, 3, 7,
        // Row 4
        7, 3, 3, 7, 3, 7, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 7,
        // Row 5
        7, 7, 7, 7, 7, 7, 3, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7,
        // Row 6
        7, 3, 3, 3, 3, 3, 3, 7, 3, 3, 3, 3, 3, 3, 7, 3, 3, 3, 3, 7,
        // Row 7
        7, 3, 7, 7, 7, 7, 7, 7, 3, 3, 3, 3, 3, 3, 7, 3, 3, 3, 3, 7,
        // Row 8
        7, 3, 7, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 7, 3, 7, 3, 3, 7,
        // Row 9
        7, 3, 7, 3, 7, 7, 7, 7, 7, 7, 3, 3, 3, 3, 7, 3, 7, 3, 3, 7,
        // Row 10
        7, 3, 7, 3, 7, 3, 3, 3, 7, 3, 3, 3, 3, 3, 7, 3, 7, 3, 3, 7,
        // Row 11 (Gate at 7,11 roughly)
        7, 3, 7, 3, 7, 3, 3, 3, 7, 3, 3, 3, 3, 3, 7, 3, 7, 3, 3, 7,
        // Row 12
        7, 3, 7, 3, 7, 3, 3, 3, 7, 3, 3, 3, 3, 3, 7, 3, 7, 3, 3, 7,
        // Row 13 (Switch area at 15,13)
        7, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 7,
        // Row 14
        7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7
    ],

    collision: [
        // Row 0
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        // Row 1
        1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1,
        // Row 2
        1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1,
        // Row 3
        1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1,
        // Row 4
        1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1,
        // Row 5
        1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
        // Row 6
        1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
        // Row 7
        1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
        // Row 8
        1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1,
        // Row 9
        1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1,
        // Row 10
        1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1,
        // Row 11
        1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1,
        // Row 12
        1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1,
        // Row 13
        1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1,
        // Row 14
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1
    ],

    decoration: Array(300).fill(0).map((_, i) => {
        // Random simple decorations
        if (Math.random() > 0.95) return 10; // Crate
        return 0;
    }),

    playerSpawn: { x: 64, y: 64 },
    // Custom data for gameplay (optional usage)
    gatePosition: { x: 224, y: 352 }, // Grid 7,11
    switchPosition: { x: 480, y: 416 } // Grid 15,13
};

// Keep jungle village map
export const jungleVillageMap = {
    width: 30,
    height: 20,
    tileSize: 32,

    ground: Array(600).fill(1),

    decoration: Array(600).fill(0).map((_, i) => {
        const x = i % 30;
        const y = Math.floor(i / 30);

        // Trees
        if ((x === 2 || x === 27) && y >= 1 && y <= 4) {
            if (y === 1 || y === 2) return 6; // Leaves
            if (y === 3 || y === 4) return 5; // Trunk
        }

        // Buildings
        if (x >= 6 && x <= 10 && y >= 6 && y <= 10) {
            if (y === 6 || y === 10 || x === 6 || x === 10) return 7; // Walls
        }
        if (x >= 16 && x <= 20 && y >= 6 && y <= 10) {
            if (y === 6 || y === 10 || x === 16 || x === 20) return 7;
        }

        // Flowers
        if ((x === 1 || x === 28) && (y === 15 || y === 16)) return 8;

        return 0;
    }),

    collision: Array(600).fill(0).map((_, i) => {
        const x = i % 30;
        const y = Math.floor(i / 30);

        // Border walls
        if (x === 0 || x === 29 || y === 0 || y === 19) return 1;

        // Trees
        if ((x === 2 || x === 27) && y >= 1 && y <= 4) return 1;

        // Buildings
        if (x >= 6 && x <= 10 && y >= 6 && y <= 10) {
            if (y === 6 || y === 10 || x === 6 || x === 10) {
                if (!(y === 10 && x === 8)) return 1; // Door at bottom center
            }
        }
        if (x >= 16 && x <= 20 && y >= 6 && y <= 10) {
            if (y === 6 || y === 10 || x === 16 || x === 20) {
                if (!(y === 10 && x === 18)) return 1; // Door
            }
        }

        return 0;
    }),

    playerSpawn: { x: 480, y: 320 }
};
