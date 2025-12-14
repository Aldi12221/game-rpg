export default function GameOver({ gameState, onRestart, onMenu }) {
    return (
        <div className="game-over-container fade-in">
            <h1 className="game-over-title">GAME OVER</h1>

            <div className="final-stats">
                <div className="stat-row">
                    <span className="label">Final Score:</span>
                    <span className="value">{gameState.score}</span>
                </div>
                <div className="stat-row">
                    <span className="label">Wave Reached:</span>
                    <span className="value">{gameState.wave}</span>
                </div>
                <div className="stat-row">
                    <span className="label">Total Kills:</span>
                    <span className="value">{gameState.kills}</span>
                </div>
            </div>

            <div>
                <button className="menu-button" onClick={onRestart}>
                    RETRY
                </button>
                <button className="menu-button" onClick={onMenu}>
                    MAIN MENU
                </button>
            </div>
        </div>
    );
}
