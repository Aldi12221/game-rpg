// NPC data for jungle village
export const npcData = {
    elder: {
        id: 'elder',
        name: 'Village Elder',
        type: 'elder',
        dialogue: [
            {
                speaker: 'Village Elder',
                text: 'Welcome to our jungle village, young adventurer! We need your help...',
                choices: [
                    {
                        text: 'What do you need?', next: {
                            speaker: 'Village Elder',
                            text: 'The ancient ruins to the east have been overrun by monsters. Can you help us clear them?',
                            choices: [
                                { text: 'I will help!', questId: 'clear_ruins' },
                                { text: 'Not now', next: null }
                            ]
                        }
                    },
                    { text: 'Goodbye', next: null }
                ]
            }
        ],
        position: { x: 320, y: 256 },
        patrol: null
    },

    merchant: {
        id: 'merchant',
        name: 'Jungle Merchant',
        type: 'merchant',
        dialogue: [
            {
                speaker: 'Jungle Merchant',
                text: 'Looking to buy some supplies? I have potions and herbs!',
                choices: [
                    { text: 'Show me your wares', next: { speaker: 'Merchant', text: 'Coming soon!' } },
                    { text: 'Maybe later', next: null }
                ]
            }
        ],
        position: { x: 544, y: 256 },
        patrol: null
    },

    guard: {
        id: 'guard',
        name: 'Village Guard',
        type: 'guard',
        dialogue: [
            {
                speaker: 'Village Guard',
                text: 'Use WASD to move, E to interact, and mouse to aim and shoot!',
            }
        ],
        position: { x: 480, y: 192 },
        patrol: null
    },

    villager1: {
        id: 'villager1',
        name: 'Villager',
        type: 'villager',
        dialogue: [
            {
                speaker: 'Villager',
                text: 'Beautiful day in the jungle, isn\'t it?',
            }
        ],
        position: { x: 256, y: 384 },
        patrol: [
            { x: 256, y: 384, wait: 120 },
            { x: 352, y: 384, wait: 120 },
            { x: 352, y: 320, wait: 120 },
            { x: 256, y: 320, wait: 120 }
        ]
    },

    villager2: {
        id: 'villager2',
        name: 'Villager',
        type: 'villager',
        dialogue: [
            {
                speaker: 'Villager',
                text: 'I heard there are treasures hidden in the ruins!',
            }
        ],
        position: { x: 608, y: 384 },
        patrol: [
            { x: 608, y: 384, wait: 90 },
            { x: 608, y: 320, wait: 90 }
        ]
    }
};
