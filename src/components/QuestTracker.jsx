export default function QuestTracker({ quests }) {
    if (!quests || quests.length === 0) return null;

    return (
        <div className="quest-tracker">
            <div className="quest-tracker-title">QUESTS</div>
            {quests.map((quest, index) => (
                <div key={index} className="quest-item">
                    <div className="quest-name">{quest.title}</div>
                    {quest.objectives && quest.objectives.map((objective, objIndex) => {
                        const progress = quest.progress[objective.id] || 0;
                        const isComplete = progress >= objective.required;

                        return (
                            <div key={objIndex} className={`quest-objective ${isComplete ? 'complete' : ''}`}>
                                {isComplete ? '✓' : '○'} {objective.text.replace(/\(.*\)/, `(${progress}/${objective.required})`)}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
}
