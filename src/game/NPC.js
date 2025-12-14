// NPC entity class
export class NPC {
    constructor(x, y, data) {
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 32;

        // NPC data
        this.id = data.id;
        this.name = data.name;
        this.type = data.type || 'villager'; // villager, merchant, guard, etc
        this.dialogue = data.dialogue || [];
        this.currentDialogueIndex = 0;

        // Interaction
        this.interactionRange = 40;
        this.isInteracting = false;

        // Animation
        this.animationFrame = 0;
        this.direction = 'down';

        // Patrol (for ambient NPCs)
        this.patrol = data.patrol || null;
        this.patrolIndex = 0;
        this.patrolWaitTime = 0;
        this.speed = 0.5;
    }

    update(map) {
        this.animationFrame++;

        // Handle patrol movement
        if (this.patrol && this.patrol.length > 0 && !this.isInteracting) {
            const target = this.patrol[this.patrolIndex];

            if (this.patrolWaitTime > 0) {
                this.patrolWaitTime--;
            } else {
                const dx = target.x - this.x;
                const dy = target.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 5) {
                    // Reached waypoint
                    this.patrolIndex = (this.patrolIndex + 1) % this.patrol.length;
                    this.patrolWaitTime = target.wait || 60;
                } else {
                    // Move towards waypoint with collision check
                    const moveX = (dx / distance) * this.speed;
                    const moveY = (dy / distance) * this.speed;

                    const newX = this.x + moveX;
                    const newY = this.y + moveY;

                    // Check collision with map before moving
                    if (map && !map.isCollision(newX, this.y, this.width, this.height)) {
                        this.x = newX;
                    }
                    if (map && !map.isCollision(this.x, newY, this.width, this.height)) {
                        this.y = newY;
                    }

                    // Update direction
                    if (Math.abs(dx) > Math.abs(dy)) {
                        this.direction = dx > 0 ? 'right' : 'left';
                    } else {
                        this.direction = dy > 0 ? 'down' : 'up';
                    }
                }
            }
        }
    }

    canInteract(playerX, playerY) {
        const dx = playerX - this.x;
        const dy = playerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.interactionRange;
    }

    getDialogue() {
        if (this.dialogue.length === 0) return null;

        const dialogue = this.dialogue[this.currentDialogueIndex];
        return dialogue;
    }

    advanceDialogue() {
        this.currentDialogueIndex = (this.currentDialogueIndex + 1) % this.dialogue.length;
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}
