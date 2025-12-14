import { PixelArt } from '../utils/PixelArt';
import { CollisionDetection } from '../utils/CollisionDetection';

export class Enemy {
    constructor(x, y, type = 'basic') {
        this.x = x;
        this.y = y;
        this.width = 28;
        this.height = 28;
        this.type = type;

        // Stats based on type
        const stats = {
            basic: { speed: 1.2, health: 50, damage: 10, color: 'basic' },
            fast: { speed: 2.5, health: 30, damage: 5, color: 'fast' },
            tank: { speed: 0.8, health: 100, damage: 20, color: 'tank' }
        };

        const stat = stats[type] || stats.basic;
        this.speed = stat.speed;
        this.maxHealth = stat.health;
        this.health = this.maxHealth;
        this.damage = stat.damage;
        this.colorType = stat.color;

        this.isDead = false;
        this.deathFrame = 0;
    }

    update(playerX, playerY) {
        if (this.isDead) {
            this.deathFrame++;
            return;
        }

        // Simple AI: move towards player
        const dx = playerX - this.x;
        const dy = playerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            this.isDead = true;
        }
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    shouldRemove() {
        return this.isDead && this.deathFrame > 10;
    }

    draw(ctx) {
        if (this.isDead) {
            // Death animation
            PixelArt.drawExplosion(ctx, this.x + this.width / 2, this.y + this.height / 2, 20, this.deathFrame);
        } else {
            const healthPercent = (this.health / this.maxHealth) * 100;
            PixelArt.drawEnemy(ctx, this.x, this.y, this.width, this.colorType, healthPercent);
        }
    }
}
