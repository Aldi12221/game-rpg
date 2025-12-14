import { PixelArt } from '../utils/PixelArt';

export class PlayerExplorer {
    constructor(x, y, levelSystem) {
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 32;

        // Level system
        this.levelSystem = levelSystem;
        const stats = levelSystem.getStats();
        this.maxHealth = stats.maxHealth;
        this.health = this.maxHealth;
        this.speed = stats.speed;
        this.damage = stats.attack;

        // Combat
        this.shootCooldown = 0;
        this.shootDelay = 15;

        // Animation
        this.isMoving = false;
        this.direction = 'down';
        this.animationFrame = 0;

        // Interaction
        this.interactionRange = 40;
    }

    update(input, mousePos, map, puzzleObjects = []) {
        // Movement
        const movement = input.getMovementVector();
        this.isMoving = movement.dx !== 0 || movement.dy !== 0;

        if (this.isMoving) {
            const dx = movement.dx * this.speed;
            const dy = movement.dy * this.speed;
            const newX = this.x + dx;
            const newY = this.y + dy;

            // Check collision with map and objects
            if (!this.checkCollision(newX, this.y, map, puzzleObjects, dx, 0)) {
                this.x = newX;
            }
            if (!this.checkCollision(this.x, newY, map, puzzleObjects, 0, dy)) {
                this.y = newY;
            }


            // Update direction based on movement
            if (Math.abs(movement.dx) > Math.abs(movement.dy)) {
                this.direction = movement.dx > 0 ? 'right' : 'left';
            } else {
                this.direction = movement.dy > 0 ? 'down' : 'up';
            }

            this.animationFrame++;
        }

        // Update direction based on mouse position (for aiming)
        if (mousePos) {
            const dx = mousePos.x - (this.x + this.width / 2);
            const dy = mousePos.y - (this.y + this.height / 2);

            if (Math.abs(dx) > Math.abs(dy)) {
                this.direction = dx > 0 ? 'right' : 'left';
            } else {
                this.direction = dy > 0 ? 'down' : 'up';
            }
        }

        // Cooldown
        if (this.shootCooldown > 0) {
            this.shootCooldown--;
        }

        // Update stats from level system
        const stats = this.levelSystem.getStats();
        this.maxHealth = stats.maxHealth;
        this.speed = stats.speed;
        this.damage = stats.attack;

        // Clamp health
        if (this.health > this.maxHealth) {
            this.health = this.maxHealth;
        }
    }

    checkCollision(x, y, map, puzzleObjects, dx, dy) {
        // Check map collision
        if (map.isCollision(x, y, this.width, this.height)) {
            return true;
        }

        // Check object collision
        for (const obj of puzzleObjects) {
            if (obj.blocksMovement() && this.isOverlapping(x, y, this.width, this.height, obj)) {
                // Try to push block
                if (obj.type === 'block') {
                    if (obj.push(dx, dy, map)) {
                        return false; // Successful push, allow movement
                    }
                }
                return true; // Collision detected
            }
        }

        return false;
    }

    isOverlapping(x, y, width, height, other) {
        return !(
            x + width <= other.x ||
            x >= other.x + other.width ||
            y + height <= other.y ||
            y >= other.y + other.height
        );
    }

    canShoot() {
        return this.shootCooldown === 0;
    }

    shoot(mousePos) {
        if (!this.canShoot()) return null;

        this.shootCooldown = this.shootDelay;

        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        const dx = mousePos.x - centerX;
        const dy = mousePos.y - centerY;
        const angle = Math.atan2(dy, dx);

        return {
            x: centerX,
            y: centerY,
            angle: angle,
            damage: this.damage,
            owner: 'player'
        };
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) this.health = 0;
    }

    heal(amount) {
        this.health += amount;
        if (this.health > this.maxHealth) this.health = this.maxHealth;
    }

    isDead() {
        return this.health <= 0;
    }

    getCenterPosition() {
        return {
            x: this.x + this.width / 2,
            y: this.y + this.height / 2
        };
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    canInteractWith(entity) {
        const dx = entity.x - this.x;
        const dy = entity.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.interactionRange;
    }

    draw(ctx, camera) {
        const screenPos = camera.worldToScreen(this.x, this.y);
        PixelArt.drawPlayer(
            ctx,
            screenPos.x,
            screenPos.y,
            this.width,
            this.direction,
            this.isMoving && Math.floor(this.animationFrame / 10) % 2 === 0
        );
    }
}
