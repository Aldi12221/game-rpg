// Utility class for drawing pixel art sprites (Guardian Tales Style)
export class PixelArt {
    // Canvas context helper for clean pixel art
    static setContext(ctx) {
        ctx.imageSmoothingEnabled = false;
    }

    /**
     * Draw a Chibi-style character (Guardian Tales style)
     * Big head, expressive eyes, small body, bobbing animation
     */
    static drawChibiCharacter(ctx, x, y, width, height, type, direction, isMoving, frame) {
        const cx = x + width / 2;
        const cy = y + height / 2;

        // Bounce animation
        const bounce = isMoving ? Math.sin(frame * 0.5) * 2 : 0;
        const drawY = y + bounce;

        // Palette definitions
        const palettes = {
            player: { skin: '#ffe0d0', hair: '#ffaa00', clothes: '#3498db', accent: '#f1c40f', eyes: '#2c3e50' },
            villager: { skin: '#ffe0d0', hair: '#8d6e63', clothes: '#8d6e63', accent: '#d7ccc8', eyes: '#3e2723' },
            enemy_basic: { skin: '#ff5252', hair: '#d32f2f', clothes: '#b71c1c', accent: '#ff8a80', eyes: '#ffffff' },
            enemy_tank: { skin: '#7c4dff', hair: '#512da8', clothes: '#311b92', accent: '#b388ff', eyes: '#ffeb3b' }
        };

        const p = palettes[type] || palettes.player;

        // --- SHADOW ---
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(cx, y + height - 2, width / 3, height / 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // --- BODY (Small & Stubby) ---
        ctx.fillStyle = p.clothes;
        // Torso
        ctx.fillRect(cx - 6, drawY + 18, 12, 10);
        // Belt/Accent
        ctx.fillStyle = p.accent;
        ctx.fillRect(cx - 6, drawY + 22, 12, 2);

        // --- ARMS & LEGS (Dynamic based on direction) ---
        ctx.fillStyle = p.clothes;

        if (isMoving) {
            // Legs (Running)
            const legOffset = Math.sin(frame * 0.5) * 4;
            ctx.fillRect(cx - 5, drawY + 28, 4, 4 + legOffset);
            ctx.fillRect(cx + 1, drawY + 28, 4, 4 - legOffset);

            // Arms (Swinging)
            ctx.fillStyle = p.skin;
            const armOffset = Math.cos(frame * 0.5) * 4;
            ctx.fillRect(cx - 9, drawY + 20 + armOffset, 3, 6);
            ctx.fillRect(cx + 6, drawY + 20 - armOffset, 3, 6);
        } else {
            // Standing
            ctx.fillRect(cx - 5, drawY + 28, 4, 4);
            ctx.fillRect(cx + 1, drawY + 28, 4, 4);

            // Arms (Idle)
            ctx.fillStyle = p.skin;
            ctx.fillRect(cx - 9, drawY + 20, 3, 6);
            ctx.fillRect(cx + 6, drawY + 20, 3, 6);
        }

        // --- HEAD (Big! The signature look) ---
        const headY = drawY; // Top of sprite

        // Hair (Back)
        ctx.fillStyle = p.hair;
        ctx.beginPath();
        ctx.arc(cx, headY + 12, 15, 0, Math.PI * 2);
        ctx.fill();

        // Face Shape
        ctx.fillStyle = p.skin;
        ctx.fillRect(cx - 12, headY + 4, 24, 18);
        // Rounded chin
        ctx.beginPath();
        ctx.arc(cx, headY + 18, 12, 0, Math.PI, false); // Bottom half circle
        ctx.fill();

        // Hair (Front/Bangs)
        ctx.fillStyle = p.hair;
        if (direction === 'down' || direction === 'left' || direction === 'right') {
            ctx.beginPath();
            ctx.moveTo(cx - 14, headY + 6);
            ctx.quadraticCurveTo(cx, headY - 2, cx + 14, headY + 6); // Top arch
            ctx.lineTo(cx + 14, headY + 14);
            ctx.lineTo(cx + 8, headY + 8);  // Spikes
            ctx.lineTo(cx + 0, headY + 12);
            ctx.lineTo(cx - 8, headY + 8);
            ctx.lineTo(cx - 14, headY + 14);
            ctx.fill();
        }

        // --- FACIAL FEATURES (The "Anime" Eyes) ---
        if (direction !== 'up') {
            const eyeY = headY + 12;
            const eyeSize = 4;
            const eyeSpacing = 5;

            ctx.fillStyle = p.eyes;
            // Left Eye
            ctx.fillRect(cx - eyeSpacing - eyeSize, eyeY, eyeSize, eyeSize + 2);
            // Right Eye
            ctx.fillRect(cx + eyeSpacing, eyeY, eyeSize, eyeSize + 2);

            // Highlights (Sparkle)
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(cx - eyeSpacing - eyeSize + 2, eyeY, 2, 2);
            ctx.fillRect(cx + eyeSpacing + 2, eyeY, 2, 2);

            // Blush (Cute factor)
            ctx.fillStyle = 'rgba(255, 100, 100, 0.3)';
            ctx.fillRect(cx - 12, headY + 18, 4, 2);
            ctx.fillRect(cx + 8, headY + 18, 4, 2);
        }

        // Weapon (Sword) - if player
        if (type === 'player') {
            ctx.fillStyle = '#bdc3c7'; // Metal
            ctx.save();
            ctx.translate(cx + 10, drawY + 24);
            // Dynamic sword swing would go here, static for now
            ctx.rotate(-Math.PI / 4);
            ctx.fillRect(0, -8, 4, 16); // Blade
            ctx.fillStyle = '#8e44ad'; // Handle
            ctx.fillRect(1, 4, 2, 6);
            ctx.restore();
        }
    }

    // Proxy for Player
    static drawPlayer(ctx, x, y, size, direction = 'down', isMoving = false) {
        // Use a static frame counter or approximate it if not passed
        const frame = Date.now() / 100;
        this.drawChibiCharacter(ctx, x, y, size, size, 'player', direction, isMoving, frame);
    }

    // Proxy for NPC
    static drawNPC(ctx, x, y, size, type = 'villager', direction = 'down') {
        const frame = Date.now() / 150; // Slower idle
        this.drawChibiCharacter(ctx, x, y, size, size, 'villager', direction, false, frame);
    }

    // Proxy for Enemy
    static drawEnemy(ctx, x, y, size, type = 'basic', health = 100) {
        const frame = Date.now() / 100;
        const enemyType = type === 'tank' ? 'enemy_tank' : 'enemy_basic';

        // Shake if hurt?
        this.drawChibiCharacter(ctx, x, y, size, size, enemyType, 'down', true, frame);

        // Health Bar (Floating)
        if (health < 100) {
            const cx = x + size / 2;
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(cx - 10, y - 8, 20, 4);
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(cx - 9, y - 7, 18 * (health / 100), 2);
        }
    }

    // --- 2.5D ENVIRONMENT ---

    static drawTile(ctx, tileId, x, y, size) {
        // Create 2.5D illusion for walls
        // Wall Top: lighter color, top 1/3
        // Wall Front: darker color, bottom 2/3

        const p = size / 8; // 4px

        switch (tileId) {
            case 7: // WALL
                // Top Face (Roof)
                ctx.fillStyle = '#5d4037'; // Dark wood/stone top
                ctx.fillRect(x, y, size, size * 0.4);

                // Bevel/Highlight on top edge
                ctx.fillStyle = '#795548';
                ctx.fillRect(x, y, size, size * 0.05);

                // Front Face (Vertical wall)
                ctx.fillStyle = '#3e2723'; // Darker face
                ctx.fillRect(x, y + size * 0.4, size, size * 0.6);

                // Brick details on front face
                ctx.fillStyle = '#4e342e';
                ctx.fillRect(x + p, y + p * 4, p * 2, p);
                ctx.fillRect(x + p * 5, y + p * 6, p * 2, p);

                // Shadow at base
                ctx.fillStyle = 'rgba(0,0,0,0.3)';
                ctx.fillRect(x, y + size - p, size, p);
                break;

            case 3: // STONE FLOOR (Dungeon)
                ctx.fillStyle = '#263238'; // Dark blue-grey floor
                ctx.fillRect(x, y, size, size);

                // Checkered texture
                ctx.fillStyle = '#37474f';
                if ((x + y) % (size * 2) === 0) {
                    ctx.fillRect(x + p * 2, y + p * 2, p * 4, p * 4);
                }
                break;

            case 10: // CRATE (Decor)
                // Draw 3D Box
                // Top
                ctx.fillStyle = '#d7ccc8';
                ctx.fillRect(x + 4, y + 4, size - 8, size - 12);
                // Front
                ctx.fillStyle = '#a1887f';
                ctx.fillRect(x + 4, y + size - 8, size - 8, 8);
                // Detail
                ctx.fillStyle = '#8d6e63';
                ctx.fillRect(x + 6, y + 6, size - 12, size - 16);
                break;

            case 9: // TORCH
                // Wall mount
                ctx.fillStyle = '#424242';
                ctx.fillRect(x + 12, y + 10, 8, 8);
                // Fire
                const flicker = Math.random();
                ctx.fillStyle = flicker > 0.5 ? '#ffab00' : '#ff6d00';
                ctx.beginPath();
                ctx.arc(x + 16, y + 10, 6, 0, Math.PI * 2);
                ctx.fill();
                // Glow
                ctx.fillStyle = 'rgba(255, 171, 0, 0.2)';
                ctx.beginPath();
                ctx.arc(x + 16, y + 10, 20, 0, Math.PI * 2);
                ctx.fill();
                break;

            default: // Void/Other
                // Just fill dark to blend
                ctx.fillStyle = '#1a1a1a';
                ctx.fillRect(x, y, size, size);
        }
    }

    // Draw puzzle objects (GT Style)
    static drawPuzzleObject(ctx, x, y, size, type, state = {}) {
        const p = size / 8;

        switch (type) {
            case 'block':
                // Big moveable stone block with glyph
                ctx.fillStyle = '#bdbdbd'; // Light grey top
                ctx.fillRect(x, y, size, size * 0.8);
                ctx.fillStyle = '#757575'; // Side
                ctx.fillRect(x, y + size * 0.8, size, size * 0.2);

                // Glyph/Symbol
                ctx.fillStyle = '#e0e0e0';
                ctx.fillRect(x + p * 2, y + p * 2, p * 4, p * 4);
                break;

            case 'switch':
                // Big red button
                ctx.fillStyle = '#424242'; // Base
                ctx.fillRect(x + p, y + p * 5, p * 6, p * 3);

                if (state.activated) {
                    ctx.fillStyle = '#b71c1c'; // Pressed red
                    ctx.fillRect(x + p * 1.5, y + p * 6, p * 5, p);
                } else {
                    ctx.fillStyle = '#f44336'; // Unpressed bright red
                    ctx.fillRect(x + p * 1.5, y + p * 4, p * 5, p * 3);
                    // 3D side of button
                    ctx.fillStyle = '#c62828';
                    ctx.fillRect(x + p * 1.5, y + p * 7, p * 5, p * 1);
                }
                break;

            case 'gate':
                if (!state.isOpen) {
                    // Iron bars
                    ctx.fillStyle = '#263238'; // Dark metal frame
                    ctx.fillRect(x, y, size, size);

                    ctx.fillStyle = '#78909c'; // Bars
                    for (let i = 1; i < 4; i++) {
                        ctx.fillRect(x + i * 8, y, 4, size);
                    }
                    ctx.fillRect(x, y + 10, size, 4);
                    ctx.fillRect(x, y + 22, size, 4);
                } else {
                    // Open/Floor
                    ctx.fillStyle = '#263238';
                    ctx.fillRect(x, y, size, size);
                    // Shadow of open bars
                    ctx.fillStyle = '#000000';
                    ctx.fillRect(x, y, 4, size);
                    ctx.fillRect(x + size - 4, y, 4, size);
                }
                break;
        }
    }

    // Nice Interaction Bubble (GT Style emojis)
    static drawInteractionPrompt(ctx, x, y, size) {
        const cx = x;
        const cy = y - size - 10;

        // Bubble
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        // Triangle pointer
        ctx.beginPath();
        ctx.moveTo(cx - 5, cy + 8);
        ctx.lineTo(cx, cy + 18);
        ctx.lineTo(cx + 5, cy + 8);
        ctx.fill();

        // Hand Icon
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(cx - 3, cy - 2, 6, 4);
        ctx.fillRect(cx - 4, cy - 5, 2, 4); // Finger
        ctx.fillRect(cx - 1, cy - 6, 2, 4); // Finger
        ctx.fillRect(cx + 2, cy - 5, 2, 4); // Finger
    }

    // Keep item drawing for health/coins
    static drawItem(ctx, x, y, size, itemType) {
        // Simple floating icons
        const bounce = Math.sin(Date.now() / 200) * 2;
        const drawY = y + bounce;

        if (itemType === 'herb') {
            ctx.fillStyle = '#2ecc71';
            ctx.beginPath();
            ctx.arc(x + size / 2, drawY + size / 2, size / 3, 0, Math.PI * 2);
            ctx.fill();
            // Leaf detail
            ctx.fillStyle = '#a5d6a7';
            ctx.fillRect(x + size / 2, drawY + size / 2 - 5, 2, 4);
        } else if (itemType === 'potion') {
            ctx.fillStyle = '#9c27b0';
            ctx.beginPath();
            ctx.arc(x + size / 2, drawY + size / 2 + 2, size / 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#eeeeee'; // Cork
            ctx.fillRect(x + size / 2 - 3, drawY + size / 2 - 8, 6, 4);
        }
    }

    // Projectile (Energy ball style)
    static drawProjectile(ctx, x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 4, 0, Math.PI * 2);
        ctx.fill();
    }

    // Explosion (Pop effect)
    static drawExplosion(ctx, x, y, radius, frame) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, radius * (frame / 5), 0, Math.PI * 2);
        ctx.stroke();

        // Smoke clouds
        ctx.fillStyle = '#bdc3c7';
        for (let i = 0; i < 4; i++) {
            const angle = (Math.PI / 2) * i + frame;
            const dist = radius * 0.8;
            ctx.beginPath();
            ctx.arc(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, radius / 3 * (1 - frame / 20), 0, Math.PI * 2);
            ctx.fill();
        }
    }
}
