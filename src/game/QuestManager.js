// Quest management system
export class QuestManager {
    constructor() {
        this.activeQuests = [];
        this.completedQuests = [];
    }

    addQuest(quest) {
        if (!this.hasQuest(quest.id)) {
            this.activeQuests.push({
                ...quest,
                progress: {},
                started: Date.now()
            });
            return true;
        }
        return false;
    }

    hasQuest(questId) {
        return this.activeQuests.some(q => q.id === questId) ||
            this.completedQuests.some(q => q.id === questId);
    }

    updateProgress(questId, objectiveId, value) {
        const quest = this.activeQuests.find(q => q.id === questId);
        if (!quest) return false;

        if (!quest.progress) quest.progress = {};
        quest.progress[objectiveId] = value;

        // Check if quest is complete
        if (this.isQuestComplete(quest)) {
            this.completeQuest(questId);
            return { completed: true, quest };
        }

        return { completed: false, quest };
    }

    isQuestComplete(quest) {
        if (!quest.objectives) return false;

        for (const objective of quest.objectives) {
            const progress = quest.progress[objective.id] || 0;
            if (progress < objective.required) {
                return false;
            }
        }

        return true;
    }

    completeQuest(questId) {
        const index = this.activeQuests.findIndex(q => q.id === questId);
        if (index !== -1) {
            const quest = this.activeQuests.splice(index, 1)[0];
            quest.completed = Date.now();
            this.completedQuests.push(quest);
            return quest.rewards || null;
        }
        return null;
    }

    getActiveQuests() {
        return this.activeQuests;
    }

    getQuestProgress(questId) {
        const quest = this.activeQuests.find(q => q.id === questId);
        return quest ? quest.progress : null;
    }
}
