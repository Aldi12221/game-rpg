// Level and progression system
export class LevelSystem {
    constructor() {
        this.level = 1;
        this.experience = 0;
        this.experienceToNextLevel = 100;

        // Base stats
        this.baseHealth = 100;
        this.baseAttack = 25;
        this.baseSpeed = 3;

        // Stat bonuses per level
        this.healthPerLevel = 20;
        this.attackPerLevel = 5;
        this.speedPerLevel = 0.2;
    }

    addExperience(amount) {
        this.experience += amount;

        const levelsGained = [];
        while (this.experience >= this.experienceToNextLevel) {
            this.experience -= this.experienceToNextLevel;
            this.level++;
            levelsGained.push(this.level);
            this.experienceToNextLevel = Math.floor(100 * Math.pow(1.5, this.level - 1));
        }

        return levelsGained;
    }

    getStats() {
        return {
            level: this.level,
            maxHealth: this.baseHealth + (this.level - 1) * this.healthPerLevel,
            attack: this.baseAttack + (this.level - 1) * this.attackPerLevel,
            speed: this.baseSpeed + (this.level - 1) * this.speedPerLevel,
            experience: this.experience,
            experienceToNextLevel: this.experienceToNextLevel
        };
    }

    getExperiencePercent() {
        return (this.experience / this.experienceToNextLevel) * 100;
    }

    reset() {
        this.level = 1;
        this.experience = 0;
        this.experienceToNextLevel = 100;
    }
}
