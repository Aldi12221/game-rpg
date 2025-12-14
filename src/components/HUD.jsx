import QuestTracker from './QuestTracker';

export default function HUD({ gameState }) {
    const healthPercent = (gameState.health / gameState.maxHealth) * 100;
    const xpPercent = gameState.experiencePercent || 0;

    return (
        <>
            <div className="hud">
                <div className="hud-left">
                    <div className="health-bar-container">
                        <div className="health-bar-label">HEALTH</div>
                        <div className="health-bar">
                            <div
                                className="health-bar-fill"
                                style={{ width: `${healthPercent}%` }}
                            />
                        </div>
                    </div>

                    <div className="xp-bar-container">
                        <div className="xp-bar-label">LEVEL {gameState.level} - XP</div>
                        <div className="xp-bar">
                            <div
                                className="xp-bar-fill"
                                style={{ width: `${xpPercent}%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="hud-right">
                    <div className="stat-display">
                        <span className="stat-label">GOLD:</span>
                        <span className="stat-value">{gameState.gold}</span>
                    </div>
                    <div className="stat-display">
                        <span className="stat-label">SCORE:</span>
                        <span className="stat-value">{gameState.score}</span>
                    </div>
                </div>
            </div>

            <QuestTracker quests={gameState.activeQuests} />
        </>
    );
}
