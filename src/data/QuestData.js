// Quest definitions - expanded with more quests
export const questData = {
    welcome: {
        id: 'welcome',
        title: 'Welcome to the Jungle',
        description: 'Talk to the Village Elder to learn about the village.',
        objectives: [
            { id: 'talk_elder', type: 'talk', target: 'elder', required: 1, text: 'Talk to the Village Elder' }
        ],
        rewards: {
            experience: 50,
            gold: 10
        },
        autoStart: true
    },

    gather_herbs: {
        id: 'gather_herbs',
        title: 'Gather Jungle Herbs',
        description: 'Collect 5 herbs from around the village for the healer.',
        objectives: [
            { id: 'collect_herbs', type: 'collect', target: 'herb', required: 5, text: 'Collect herbs (0/5)' }
        ],
        rewards: {
            experience: 100,
            gold: 25,
            items: [{ id: 'potion', quantity: 2 }]
        }
    },

    clear_ruins: {
        id: 'clear_ruins',
        title: 'Clear the Ancient Ruins',
        description: 'Defeat 10 monsters in the ancient ruins to make it safe.',
        objectives: [
            { id: 'defeat_monsters', type: 'defeat', target: 'any', required: 10, text: 'Defeat monsters (0/10)' }
        ],
        rewards: {
            experience: 250,
            gold: 100,
            items: [{ id: 'key', quantity: 1 }]
        }
    },

    solve_puzzle: {
        id: 'solve_puzzle',
        title: 'The Ancient Puzzle',
        description: 'Solve the puzzle in the ruins to unlock the treasure room.',
        objectives: [
            { id: 'activate_switch', type: 'puzzle', target: 'switch', required: 1, text: 'Activate the ancient switch' }
        ],
        rewards: {
            experience: 150,
            gold: 75
        }
    },

    explore_dungeon: {
        id: 'explore_dungeon',
        title: 'Explore the Dark Dungeon',
        description: 'Navigate through the winding corridors of the ancient dungeon.',
        objectives: [
            { id: 'reach_center', type: 'explore', target: 'dungeon_center', required: 1, text: 'Reach the dungeon center' }
        ],
        rewards: {
            experience: 200,
            gold: 80,
            items: [{ id: 'torch', quantity: 3 }]
        }
    },

    collect_treasure: {
        id: 'collect_treasure',
        title: 'Treasure Hunter',
        description: 'Find and collect 10 gold coins scattered throughout the world.',
        objectives: [
            { id: 'collect_coins', type: 'collect', target: 'coin', required: 10, text: 'Collect coins (0/10)' }
        ],
        rewards: {
            experience: 150,
            gold: 50
        }
    },

    master_swordsman: {
        id: 'master_swordsman',
        title: 'Master Swordsman',
        description: 'Defeat 25 enemies with your sword to prove your skill.',
        objectives: [
            { id: 'sword_kills', type: 'defeat', target: 'any', required: 25, text: 'Defeat enemies (0/25)' }
        ],
        rewards: {
            experience: 400,
            gold: 150,
            items: [{ id: 'legendary_sword', quantity: 1 }]
        }
    },

    help_villagers: {
        id: 'help_villagers',
        title: 'Help the Villagers',
        description: 'Talk to all villagers to learn about their problems.',
        objectives: [
            { id: 'talk_villagers', type: 'talk', target: 'villagers', required: 3, text: 'Talk to villagers (0/3)' }
        ],
        rewards: {
            experience: 80,
            gold: 30
        }
    }
};

// Item definitions - expanded
export const itemData = {
    herb: {
        id: 'herb',
        name: 'Jungle Herb',
        type: 'herb',
        stackable: true,
        consumable: false,
        description: 'A medicinal herb found in the jungle.'
    },

    potion: {
        id: 'potion',
        name: 'Health Potion',
        type: 'potion',
        stackable: true,
        consumable: true,
        description: 'Restores 50 HP.',
        effect: { type: 'heal', amount: 50 }
    },

    coin: {
        id: 'coin',
        name: 'Gold Coin',
        type: 'coin',
        stackable: true,
        consumable: false,
        description: 'Currency of the realm.'
    },

    key: {
        id: 'key',
        name: 'Ancient Key',
        type: 'key',
        stackable: false,
        consumable: false,
        description: 'An old key that might unlock something important.'
    },

    torch: {
        id: 'torch',
        name: 'Torch',
        type: 'torch',
        stackable: true,
        consumable: false,
        description: 'Provides light in dark dungeons.'
    },

    legendary_sword: {
        id: 'legendary_sword',
        name: 'Legendary Sword',
        type: 'weapon',
        stackable: false,
        consumable: false,
        description: 'A powerful sword forged by ancient smiths. +10 Attack.'
    }
};
