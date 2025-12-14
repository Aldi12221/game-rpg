// Dialogue system for managing conversations
export class DialogueSystem {
    constructor() {
        this.isActive = false;
        this.currentDialogue = null;
        this.currentText = '';
        this.fullText = '';
        this.textIndex = 0;
        this.typewriterSpeed = 2; // characters per frame
        this.onComplete = null;
    }

    startDialogue(dialogue, onComplete) {
        this.isActive = true;
        this.currentDialogue = dialogue;
        this.fullText = dialogue.text || '';
        this.currentText = '';
        this.textIndex = 0;
        this.onComplete = onComplete;
    }

    update() {
        if (!this.isActive) return;

        // Typewriter effect
        if (this.textIndex < this.fullText.length) {
            this.textIndex += this.typewriterSpeed;
            this.currentText = this.fullText.substring(0, Math.floor(this.textIndex));
        }
    }

    skip() {
        // Skip to end of text
        this.textIndex = this.fullText.length;
        this.currentText = this.fullText;
    }

    isComplete() {
        return this.textIndex >= this.fullText.length;
    }

    advance() {
        if (!this.isComplete()) {
            this.skip();
            return false;
        }

        // Check if there are choices
        if (this.currentDialogue.choices && this.currentDialogue.choices.length > 0) {
            return true; // Wait for choice selection
        }

        // End dialogue
        this.close();
        return true;
    }

    selectChoice(choiceIndex) {
        if (!this.currentDialogue.choices) return;

        const choice = this.currentDialogue.choices[choiceIndex];
        if (choice && choice.next) {
            this.startDialogue(choice.next, this.onComplete);
        } else {
            this.close();
        }
    }

    close() {
        this.isActive = false;
        this.currentDialogue = null;
        this.currentText = '';
        this.fullText = '';
        this.textIndex = 0;

        if (this.onComplete) {
            this.onComplete();
            this.onComplete = null;
        }
    }

    getCurrentText() {
        return this.currentText;
    }

    getSpeaker() {
        return this.currentDialogue?.speaker || 'Unknown';
    }

    getChoices() {
        return this.currentDialogue?.choices || [];
    }
}
