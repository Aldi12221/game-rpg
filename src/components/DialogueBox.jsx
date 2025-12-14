export default function DialogueBox({ dialogue, onChoice }) {
    if (!dialogue) return null;

    const { speaker, text, choices, isComplete } = dialogue;

    return (
        <div className="dialogue-container">
            <div className="dialogue-box">
                <div className="dialogue-speaker">{speaker}</div>
                <div className="dialogue-text">{text}</div>

                {isComplete && choices && choices.length > 0 && (
                    <div className="dialogue-choices">
                        {choices.map((choice, index) => (
                            <button
                                key={index}
                                className="dialogue-choice-button"
                                onClick={() => onChoice(index)}
                            >
                                {choice.text}
                            </button>
                        ))}
                    </div>
                )}

                {isComplete && (!choices || choices.length === 0) && (
                    <div className="dialogue-continue">
                        <span className="blink">▼ Press E or Click to continue</span>
                    </div>
                )}
            </div>
        </div>
    );
}
