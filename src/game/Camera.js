// Camera system for following player
export class Camera {
    constructor(x, y, width, height, worldWidth, worldHeight) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.worldWidth = worldWidth;
        this.worldHeight = worldHeight;

        // Smooth follow
        this.targetX = x;
        this.targetY = y;
        this.smoothness = 0.1;
    }

    follow(targetX, targetY, targetWidth, targetHeight) {
        // Center camera on target
        this.targetX = targetX + targetWidth / 2 - this.width / 2;
        this.targetY = targetY + targetHeight / 2 - this.height / 2;

        // Smooth interpolation
        this.x += (this.targetX - this.x) * this.smoothness;
        this.y += (this.targetY - this.y) * this.smoothness;

        // Keep camera within world bounds
        this.x = Math.max(0, Math.min(this.worldWidth - this.width, this.x));
        this.y = Math.max(0, Math.min(this.worldHeight - this.height, this.y));
    }

    update(worldWidth, worldHeight) {
        this.worldWidth = worldWidth;
        this.worldHeight = worldHeight;
    }

    worldToScreen(worldX, worldY) {
        return {
            x: worldX - this.x,
            y: worldY - this.y
        };
    }

    screenToWorld(screenX, screenY) {
        return {
            x: screenX + this.x,
            y: screenY + this.y
        };
    }

    isVisible(x, y, width, height) {
        return !(
            x + width < this.x ||
            x > this.x + this.width ||
            y + height < this.y ||
            y > this.y + this.height
        );
    }
}
