export default function MainMenu({ onStart }) {
    return (
        <div className="menu-container fade-in">
            <h1 className="game-title">PIXEL DUNGEON</h1>
            <p className="game-subtitle">Soul Knight Style RPG</p>

            <button className="menu-button" onClick={onStart}>
                START GAME
            </button>

            <div className="controls-info">
                <div className="controls-title">CONTROLS</div>
                <div className="control-item">
                    <span className="control-key">WASD</span> or <span className="control-key">ARROWS</span> - Move
                </div>
                <div className="control-item">
                    <span className="control-key">MOUSE</span> - Aim
                </div>
                <div className="control-item">
                    <span className="control-key">CLICK</span> - Shoot
                </div>
            </div>
        </div>
    );
}
