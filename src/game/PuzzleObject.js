// Puzzle objects (blocks, switches, gates)
export class PuzzleObject {
    constructor(x, y, type, data = {}) {
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 32;
        this.type = type; // 'block', 'switch', 'gate'

        // Type-specific properties
        switch (type) {
            case 'block':
                this.pushable = true;
                this.isPushing = false;
                break;
            case 'switch':
                this.activated = false;
                this.linkedGates = data.linkedGates || [];
                break;
            case 'gate':
                this.id = data.id;
                this.isOpen = false;
                this.requiresSwitch = data.requiresSwitch || false;
                break;
        }
    }

    update(player, otherObjects) {
        if (this.type === 'switch') {
            // Check if player or block is on switch
            const wasActivated = this.activated;
            this.activated = this.isOverlapping(player);

            // Check blocks
            if (!this.activated) {
                for (const obj of otherObjects) {
                    if (obj.type === 'block' && this.isOverlapping(obj)) {
                        this.activated = true;
                        break;
                    }
                }
            }

            // Trigger linked gates
            if (this.activated !== wasActivated) {
                this.triggerLinkedGates(otherObjects);
            }
        }
    }

    push(dx, dy, map) {
        if (this.type !== 'block' || !this.pushable) return false;

        const newX = this.x + dx;
        const newY = this.y + dy;

        // Check collision with map
        if (map && map.isCollision(newX, newY, this.width, this.height)) {
            return false;
        }

        this.x = newX;
        this.y = newY;
        return true;
    }

    isOverlapping(other) {
        return !(
            this.x + this.width < other.x ||
            this.x > other.x + other.width ||
            this.y + this.height < other.y ||
            this.y > other.y + other.height
        );
    }

    triggerLinkedGates(objects) {
        for (const obj of objects) {
            if (obj.type === 'gate' && this.linkedGates.includes(obj.id)) {
                obj.isOpen = this.activated;
            }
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

    blocksMovement() {
        if (this.type === 'block') return true;
        if (this.type === 'gate') return !this.isOpen;
        return false;
    }
}
