import { PlayerExplorer } from './Player';
import { Enemy } from './Enemy';
import { Projectile } from './Projectile';
import { NPC } from './NPC';
import { Item, Inventory } from './Inventory';
import { PuzzleObject } from './PuzzleObject';
import { TileMap } from './TileMap';
import { Camera } from './Camera';
import { LevelSystem } from './LevelSystem';
import { DialogueSystem } from './DialogueSystem';
import { QuestManager } from './QuestManager';
import { CollisionDetection } from '../utils/CollisionDetection';
import { PixelArt } from '../utils/PixelArt';
import { dungeonMap, jungleVillageMap } from '../data/MapData';
import { npcData } from '../data/NPCData';
import { questData, itemData } from '../data/QuestData';

export class GameEngineExplorer {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;

        // Systems
        this.levelSystem = new LevelSystem();
        this.dialogueSystem = new DialogueSystem();
        this.questManager = new QuestManager();
        this.inventory = new Inventory(20);

        // Map and camera
        this.map = new TileMap(dungeonMap.width, dungeonMap.height, dungeonMap.tileSize);
        this.map.loadMap(dungeonMap);
        this.camera = new Camera(0, 0, canvasWidth, canvasHeight, this.map.getWorldWidth(), this.map.getWorldHeight());

        // Player
        this.player = new PlayerExplorer(
            dungeonMap.playerSpawn.x,
            dungeonMap.playerSpawn.y,
            this.levelSystem
        );

        // Entities
        this.npcs = [];
        this.enemies = [];
        this.projectiles = [];
        this.items = [];
        this.puzzleObjects = [];
        this.particles = [];

        // Initialize NPCs
        this.initializeNPCs();

        // Initialize quests
        this.initializeQuests();

        // Initialize Puzzles
        this.initializePuzzles();

        // Spawn some items for testing
        this.spawnTestItems();

        // Game state
        this.isGameOver = false;
        this.score = 0;
        this.gold = 0;

        // Interaction
        this.nearbyInteractable = null;

        // Level up notification
        this.levelUpNotification = null;
        this.levelUpTimer = 0;
    }

    initializeNPCs() {
        // Clear existing NPCs for dungeon mode if needed, or just keep them
        // For now, let's just clear provided the dungeon is empty of NPCs initially
        this.npcs = [];
        /* 
        for (const key in npcData) {
            const data = npcData[key];
            const npc = new NPC(data.position.x, data.position.y, data);
            this.npcs.push(npc);
        }
        */
    }

    initializePuzzles() {
        // Gate blocking the path
        const gate = new PuzzleObject(224, 352, 'gate', { id: 'gate1', requiresSwitch: true });
        this.puzzleObjects.push(gate);

        // Switch to open it
        const floorSwitch = new PuzzleObject(480, 416, 'switch', { linkedGates: ['gate1'] });
        this.puzzleObjects.push(floorSwitch);

        // Block to push
        const block = new PuzzleObject(384, 416, 'block');
        this.puzzleObjects.push(block);
    }

    initializeQuests() {
        // Auto-start quests
        for (const key in questData) {
            const quest = questData[key];
            if (quest.autoStart) {
                this.questManager.addQuest(quest);
            }
        }
    }

    spawnTestItems() {
        // Spawn some herbs around the map
        this.items.push(new Item(400, 400, itemData.herb));
        this.items.push(new Item(500, 350, itemData.herb));
        this.items.push(new Item(300, 450, itemData.herb));
        this.items.push(new Item(600, 400, itemData.herb));
        this.items.push(new Item(450, 500, itemData.herb));

        // Spawn a potion
        this.items.push(new Item(700, 300, itemData.potion));
    }

    update(input, mousePos) {
        if (this.isGameOver) return;

        // Convert screen mouse to world coordinates
        const worldMouse = this.camera.screenToWorld(mousePos.x, mousePos.y);

        // Update dialogue system
        this.dialogueSystem.update();

        // If dialogue is active, don't update game
        if (this.dialogueSystem.isActive) {
            // Handle dialogue input
            if (input.consumeClick() || input.isKeyPressed('e')) {
                this.dialogueSystem.advance();
            }
            return;
        }

        // Update player
        this.player.update(input, worldMouse, this.map, this.puzzleObjects);

        // Update camera to follow player
        this.camera.follow(this.player.x, this.player.y, this.player.width, this.player.height);

        // Player shooting
        if (input.isMouseDown() && this.player.canShoot()) {
            const projectileData = this.player.shoot(worldMouse);
            if (projectileData) {
                this.projectiles.push(new Projectile(
                    projectileData.x,
                    projectileData.y,
                    projectileData.angle,
                    projectileData.damage,
                    projectileData.owner
                ));
            }
        }

        // Check for nearby interactables
        this.nearbyInteractable = null;

        // Check NPCs
        for (const npc of this.npcs) {
            npc.update(this.map);

            if (this.player.canInteractWith(npc)) {
                this.nearbyInteractable = { type: 'npc', entity: npc };
            }
        }

        // Check items
        for (const item of this.items) {
            item.update();

            const playerCenter = this.player.getCenterPosition();
            if (item.canPickup(playerCenter.x, playerCenter.y)) {
                this.nearbyInteractable = { type: 'item', entity: item };
            }
        }

        // Handle interaction (E key)
        if (input.consumeClick() || input.isKeyPressed('e')) {
            if (this.nearbyInteractable) {
                this.handleInteraction(this.nearbyInteractable);
            }
        }

        // Update enemies
        const playerCenter = this.player.getCenterPosition();

        this.enemies.forEach(enemy => {
            enemy.update(playerCenter.x, playerCenter.y);

            // Check collision with player
            if (!enemy.isDead && CollisionDetection.checkAABB(enemy.getBounds(), this.player.getBounds())) {
                this.player.takeDamage(enemy.damage * 0.05);
            }
        });

        // Update projectiles
        this.projectiles.forEach(projectile => {
            projectile.update(this.map.getWorldWidth(), this.map.getWorldHeight());

            // Check collision with enemies
            if (projectile.owner === 'player') {
                this.enemies.forEach(enemy => {
                    if (!enemy.isDead && CollisionDetection.checkAABB(projectile.getBounds(), enemy.getBounds())) {
                        enemy.takeDamage(projectile.damage);
                        projectile.isDead = true;

                        if (enemy.isDead) {
                            this.score += enemy.type === 'tank' ? 50 : enemy.type === 'fast' ? 30 : 20;

                            // Award XP
                            const xp = enemy.type === 'tank' ? 30 : enemy.type === 'fast' ? 15 : 10;
                            const levelsGained = this.levelSystem.addExperience(xp);

                            if (levelsGained.length > 0) {
                                this.showLevelUpNotification(levelsGained[levelsGained.length - 1]);
                            }

                            // Update quest progress
                            this.questManager.updateProgress('clear_ruins', 'defeat_monsters',
                                (this.questManager.getQuestProgress('clear_ruins')?.defeat_monsters || 0) + 1);
                        }
                    }
                });
            }
        });

        // Update puzzle objects
        this.puzzleObjects.forEach(obj => {
            obj.update(this.player, this.puzzleObjects);
        });

        // Remove dead entities
        this.enemies = this.enemies.filter(e => !e.shouldRemove());
        this.projectiles = this.projectiles.filter(p => !p.shouldRemove());
        this.items = this.items.filter(i => !i.shouldRemove);

        // Update level up notification
        if (this.levelUpTimer > 0) {
            this.levelUpTimer--;
            if (this.levelUpTimer === 0) {
                this.levelUpNotification = null;
            }
        }

        // Check game over
        if (this.player.isDead()) {
            this.isGameOver = true;
        }
    }

    handleInteraction(interactable) {
        if (interactable.type === 'npc') {
            const npc = interactable.entity;
            const dialogue = npc.getDialogue();

            if (dialogue) {
                this.dialogueSystem.startDialogue(dialogue, () => {
                    npc.advanceDialogue();

                    // Check if dialogue triggered a quest
                    if (dialogue.choices) {
                        for (const choice of dialogue.choices) {
                            if (choice.questId && questData[choice.questId]) {
                                this.questManager.addQuest(questData[choice.questId]);
                            }
                        }
                    }
                });
            }
        } else if (interactable.type === 'item') {
            const item = interactable.entity;

            if (this.inventory.addItem(item.itemData)) {
                item.shouldRemove = true;

                // Update quest progress for collection quests
                if (item.itemData.id === 'herb') {
                    const currentProgress = this.questManager.getQuestProgress('gather_herbs')?.collect_herbs || 0;
                    this.questManager.updateProgress('gather_herbs', 'collect_herbs', currentProgress + 1);
                }
            }
        }
    }

    showLevelUpNotification(level) {
        this.levelUpNotification = `LEVEL UP! Now level ${level}`;
        this.levelUpTimer = 180; // 3 seconds at 60fps
    }

    draw(ctx) {
        // Draw map
        this.map.draw(ctx, this.camera, PixelArt);

        // Draw items
        this.items.forEach(item => {
            if (this.camera.isVisible(item.x, item.y, item.width, item.height)) {
                const screenPos = this.camera.worldToScreen(item.x, item.getDisplayY());
                PixelArt.drawItem(ctx, screenPos.x, screenPos.y, item.width, item.itemData.type);
            }
        });

        // Draw puzzle objects
        this.puzzleObjects.forEach(obj => {
            if (this.camera.isVisible(obj.x, obj.y, obj.width, obj.height)) {
                const screenPos = this.camera.worldToScreen(obj.x, obj.y);
                PixelArt.drawPuzzleObject(ctx, screenPos.x, screenPos.y, obj.width, obj.type, obj);
            }
        });

        // Draw projectiles
        this.projectiles.forEach(p => {
            if (this.camera.isVisible(p.x, p.y, p.width, p.height)) {
                const screenPos = this.camera.worldToScreen(p.x - p.width / 2, p.y - p.height / 2);
                PixelArt.drawProjectile(ctx, screenPos.x, screenPos.y, p.width, p.owner === 'player' ? '#ffff00' : '#ff3366');
            }
        });

        // Draw enemies
        this.enemies.forEach(e => {
            if (this.camera.isVisible(e.x, e.y, e.width, e.height)) {
                const screenPos = this.camera.worldToScreen(e.x, e.y);
                if (e.isDead) {
                    PixelArt.drawExplosion(ctx, screenPos.x + e.width / 2, screenPos.y + e.height / 2, 20, e.deathFrame);
                } else {
                    const healthPercent = (e.health / e.maxHealth) * 100;
                    PixelArt.drawEnemy(ctx, screenPos.x, screenPos.y, e.width, e.colorType, healthPercent);
                }
            }
        });

        // Draw NPCs
        this.npcs.forEach(npc => {
            if (this.camera.isVisible(npc.x, npc.y, npc.width, npc.height)) {
                const screenPos = this.camera.worldToScreen(npc.x, npc.y);
                PixelArt.drawNPC(ctx, screenPos.x, screenPos.y, npc.width, npc.type, npc.direction);
            }
        });

        // Draw player
        this.player.draw(ctx, this.camera);

        // Draw interaction prompt
        if (this.nearbyInteractable && !this.dialogueSystem.isActive) {
            const entity = this.nearbyInteractable.entity;
            const screenPos = this.camera.worldToScreen(entity.x, entity.y);
            PixelArt.drawInteractionPrompt(ctx, screenPos.x + entity.width / 2, screenPos.y, entity.width);
        }

        // Draw level up notification
        if (this.levelUpNotification) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(this.canvasWidth / 2 - 150, 100, 300, 60);

            ctx.fillStyle = '#00ff88';
            ctx.font = '16px "Press Start 2P"';
            ctx.textAlign = 'center';
            ctx.fillText(this.levelUpNotification, this.canvasWidth / 2, 135);
            ctx.textAlign = 'left';
        }
    }

    getGameState() {
        const stats = this.levelSystem.getStats();

        return {
            health: this.player.health,
            maxHealth: this.player.maxHealth,
            level: stats.level,
            experience: stats.experience,
            experienceToNextLevel: stats.experienceToNextLevel,
            experiencePercent: this.levelSystem.getExperiencePercent(),
            score: this.score,
            gold: this.gold,
            isGameOver: this.isGameOver,
            activeQuests: this.questManager.getActiveQuests(),
            inventory: this.inventory.getItems(),
            dialogue: this.dialogueSystem.isActive ? {
                speaker: this.dialogueSystem.getSpeaker(),
                text: this.dialogueSystem.getCurrentText(),
                choices: this.dialogueSystem.getChoices(),
                isComplete: this.dialogueSystem.isComplete()
            } : null
        };
    }

    reset() {
        this.levelSystem.reset();
        this.dialogueSystem.close();
        this.questManager = new QuestManager();
        this.inventory = new Inventory(20);

        this.map = new TileMap(dungeonMap.width, dungeonMap.height, dungeonMap.tileSize);
        this.map.loadMap(dungeonMap);
        this.camera.update(this.map.getWorldWidth(), this.map.getWorldHeight());

        this.player = new PlayerExplorer(
            dungeonMap.playerSpawn.x,
            dungeonMap.playerSpawn.y,
            this.levelSystem
        );

        this.npcs = [];
        this.enemies = [];
        this.projectiles = [];
        this.items = [];
        this.puzzleObjects = [];

        this.initializeNPCs();
        this.initializeQuests();
        this.initializePuzzles();
        this.spawnTestItems();

        this.isGameOver = false;
        this.score = 0;
        this.gold = 0;
        this.nearbyInteractable = null;
        this.levelUpNotification = null;
        this.levelUpTimer = 0;
    }
}
