import { useEffect, useRef, useState } from 'react';
import { GameEngineExplorer } from '../game/GameEngine';
import { InputHandler } from '../utils/InputHandler';
import HUD from './HUD';
import MainMenu from './MainMenu';
import GameOver from './GameOver';
import DialogueBox from './DialogueBox';
import InventoryUI from './InventoryUI';

export default function Game() {
    const canvasRef = useRef(null);
    const [gameState, setGameState] = useState('menu'); // 'menu', 'playing', 'gameover'
    const [stats, setStats] = useState({
        health: 100,
        maxHealth: 100,
        level: 1,
        experience: 0,
        experienceToNextLevel: 100,
        experiencePercent: 0,
        score: 0,
        gold: 0,
        isGameOver: false,
        activeQuests: [],
        inventory: [],
        dialogue: null
    });

    const [inventoryOpen, setInventoryOpen] = useState(false);

    const gameEngineRef = useRef(null);
    const inputHandlerRef = useRef(null);
    const animationFrameRef = useRef(null);

    const CANVAS_WIDTH = 800;
    const CANVAS_HEIGHT = 600;

    useEffect(() => {
        if (gameState === 'playing') {
            startGame();
        }

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [gameState]);

    const startGame = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Initialize game engine and input handler
        if (!gameEngineRef.current) {
            gameEngineRef.current = new GameEngineExplorer(CANVAS_WIDTH, CANVAS_HEIGHT);
            inputHandlerRef.current = new InputHandler();
        } else {
            gameEngineRef.current.reset();
        }

        // Game loop
        const gameLoop = () => {
            const engine = gameEngineRef.current;
            const input = inputHandlerRef.current;

            // Get mouse position relative to canvas
            const mousePos = input.getMousePosition(canvas);

            // Update game
            engine.update(input, mousePos);

            // Draw game
            engine.draw(ctx);

            // Update stats
            const currentStats = engine.getGameState();
            setStats(currentStats);

            // Check game over
            if (currentStats.isGameOver) {
                setGameState('gameover');
                return;
            }

            // Continue loop
            animationFrameRef.current = requestAnimationFrame(gameLoop);
        };

        gameLoop();
    };

    const handleStart = () => {
        setGameState('playing');
    };

    const handleRestart = () => {
        setGameState('playing');
    };

    const handleMenu = () => {
        setGameState('menu');
    };

    const handleInventoryToggle = () => {
        setInventoryOpen(!inventoryOpen);
    };

    const handleUseItem = (itemId) => {
        if (gameEngineRef.current && gameEngineRef.current.inventory) {
            const effect = gameEngineRef.current.inventory.useItem(itemId);
            if (effect && effect.type === 'heal') {
                gameEngineRef.current.player.heal(effect.amount);
            }
        }
    };

    const handleDialogueChoice = (choiceIndex) => {
        if (gameEngineRef.current && gameEngineRef.current.dialogueSystem) {
            gameEngineRef.current.dialogueSystem.selectChoice(choiceIndex);
        }
    };

    // Handle inventory toggle with I key
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key.toLowerCase() === 'i' && gameState === 'playing') {
                setInventoryOpen(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [gameState]);

    return (
        <div className="game-container">
            {gameState === 'menu' && <MainMenu onStart={handleStart} />}

            {gameState === 'playing' && (
                <>
                    <canvas
                        ref={canvasRef}
                        width={CANVAS_WIDTH}
                        height={CANVAS_HEIGHT}
                    />
                    <HUD gameState={stats} />
                    <DialogueBox
                        dialogue={stats.dialogue}
                        onChoice={handleDialogueChoice}
                    />
                    <InventoryUI
                        inventory={stats.inventory}
                        isOpen={inventoryOpen}
                        onClose={() => setInventoryOpen(false)}
                        onUseItem={handleUseItem}
                    />

                    {/* Controls hint */}
                    {!stats.dialogue && (
                        <div className="controls-hint">
                            <span>I - Inventory</span>
                            <span>E - Interact</span>
                        </div>
                    )}
                </>
            )}

            {gameState === 'gameover' && (
                <GameOver
                    gameState={stats}
                    onRestart={handleRestart}
                    onMenu={handleMenu}
                />
            )}
        </div>
    );
}
