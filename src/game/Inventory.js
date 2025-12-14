// Inventory system
export class Inventory {
    constructor(maxSlots = 20) {
        this.maxSlots = maxSlots;
        this.items = [];
    }

    addItem(item, quantity = 1) {
        // Check if item already exists and is stackable
        const existingItem = this.items.find(i => i.id === item.id && i.stackable);

        if (existingItem) {
            existingItem.quantity += quantity;
            return true;
        }

        // Add new item
        if (this.items.length < this.maxSlots) {
            this.items.push({
                ...item,
                quantity: quantity
            });
            return true;
        }

        return false; // Inventory full
    }

    removeItem(itemId, quantity = 1) {
        const item = this.items.find(i => i.id === itemId);
        if (!item) return false;

        item.quantity -= quantity;

        if (item.quantity <= 0) {
            const index = this.items.indexOf(item);
            this.items.splice(index, 1);
        }

        return true;
    }

    hasItem(itemId, quantity = 1) {
        const item = this.items.find(i => i.id === itemId);
        return item && item.quantity >= quantity;
    }

    getItemCount(itemId) {
        const item = this.items.find(i => i.id === itemId);
        return item ? item.quantity : 0;
    }

    useItem(itemId) {
        const item = this.items.find(i => i.id === itemId);
        if (!item || !item.consumable) return null;

        this.removeItem(itemId, 1);
        return item.effect;
    }

    getItems() {
        return this.items;
    }

    isFull() {
        return this.items.length >= this.maxSlots;
    }
}

// Item entity in world
export class Item {
    constructor(x, y, itemData) {
        this.x = x;
        this.y = y;
        this.width = 16;
        this.height = 16;
        this.itemData = itemData;
        this.pickupRange = 30;

        // Animation
        this.bobOffset = 0;
        this.bobSpeed = 0.1;
    }

    update() {
        this.bobOffset += this.bobSpeed;
    }

    canPickup(playerX, playerY) {
        const dx = playerX - this.x;
        const dy = playerY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.pickupRange;
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    getDisplayY() {
        return this.y + Math.sin(this.bobOffset) * 3;
    }
}
