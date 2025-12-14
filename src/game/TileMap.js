// Tile-based map system
export class TileMap {
    constructor(width, height, tileSize = 32) {
        this.width = width; // in tiles
        this.height = height; // in tiles
        this.tileSize = tileSize;
        this.layers = {
            ground: [],
            decoration: [],
            collision: []
        };
    }

    loadMap(mapData) {
        this.layers.ground = mapData.ground || [];
        this.layers.decoration = mapData.decoration || [];
        this.layers.collision = mapData.collision || [];
    }

    getTile(layer, x, y) {
        if (!this.layers[layer]) return 0;
        const tileX = Math.floor(x / this.tileSize);
        const tileY = Math.floor(y / this.tileSize);

        if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) {
            return 0;
        }

        return this.layers[layer][tileY * this.width + tileX] || 0;
    }

    isCollision(x, y, width, height) {
        // Check all corners of the entity
        const corners = [
            { x: x, y: y },
            { x: x + width, y: y },
            { x: x, y: y + height },
            { x: x + width, y: y + height }
        ];

        for (const corner of corners) {
            const tile = this.getTile('collision', corner.x, corner.y);
            if (tile === 1) return true;
        }

        return false;
    }

    draw(ctx, camera, tileRenderer) {
        const startX = Math.floor(camera.x / this.tileSize);
        const startY = Math.floor(camera.y / this.tileSize);
        const endX = Math.min(this.width, startX + Math.ceil(camera.width / this.tileSize) + 1);
        const endY = Math.min(this.height, startY + Math.ceil(camera.height / this.tileSize) + 1);

        // Draw ground layer
        for (let y = Math.max(0, startY); y < endY; y++) {
            for (let x = Math.max(0, startX); x < endX; x++) {
                const tileId = this.layers.ground[y * this.width + x];
                if (tileId) {
                    const screenX = x * this.tileSize - camera.x;
                    const screenY = y * this.tileSize - camera.y;
                    tileRenderer.drawTile(ctx, tileId, screenX, screenY, this.tileSize);
                }
            }
        }

        // Draw decoration layer
        for (let y = Math.max(0, startY); y < endY; y++) {
            for (let x = Math.max(0, startX); x < endX; x++) {
                const tileId = this.layers.decoration[y * this.width + x];
                if (tileId) {
                    const screenX = x * this.tileSize - camera.x;
                    const screenY = y * this.tileSize - camera.y;
                    tileRenderer.drawTile(ctx, tileId, screenX, screenY, this.tileSize);
                }
            }
        }
    }

    getWorldWidth() {
        return this.width * this.tileSize;
    }

    getWorldHeight() {
        return this.height * this.tileSize;
    }
}
