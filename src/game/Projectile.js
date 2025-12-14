import { PixelArt } from '../utils/PixelArt';

export class Projectile {
    constructor(x, y, angle, damage, owner = 'player') {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = 8;
        this.damage = damage;
        this.owner = owner;
        this.width = 8;
        this.height = 8;
        this.isDead = false;

        // Calculate velocity
        this.vx = Math.cos(angle) * this.speed;
        this.vy = Math.sin(angle) * this.speed;
    }

    update(canvasWidth, canvasHeight) {
        this.x += this.vx;
        this.y += this.vy;

        // Remove if out of bounds
        if (this.x < 0 || this.x > canvasWidth || this.y < 0 || this.y > canvasHeight) {
            this.isDead = true;
        }
    }

    getBounds() {
        return {
            x: this.x - this.width / 2,
            y: this.y - this.height / 2,
            width: this.width,
            height: this.height
        };
    }

    shouldRemove() {
        return this.isDead;
    }

    draw(ctx) {
        const color = this.owner === 'player' ? '#ffff00' : '#ff3366';
        PixelArt.drawProjectile(ctx, this.x - this.width / 2, this.y - this.height / 2, this.width, color);
    }
}
