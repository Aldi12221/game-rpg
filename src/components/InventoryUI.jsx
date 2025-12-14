export default function InventoryUI({ inventory, isOpen, onClose, onUseItem }) {
    if (!isOpen) return null;

    return (
        <div className="inventory-overlay" onClick={onClose}>
            <div className="inventory-container" onClick={(e) => e.stopPropagation()}>
                <div className="inventory-header">
                    <h2>INVENTORY</h2>
                    <button className="inventory-close" onClick={onClose}>✕</button>
                </div>

                <div className="inventory-grid">
                    {inventory && inventory.map((item, index) => (
                        <div key={index} className="inventory-slot filled">
                            <div className="item-icon">{item.type === 'herb' ? '🌿' : item.type === 'potion' ? '🧪' : item.type === 'coin' ? '💰' : '🔑'}</div>
                            <div className="item-name">{item.name}</div>
                            <div className="item-quantity">x{item.quantity}</div>
                            {item.consumable && (
                                <button
                                    className="item-use-button"
                                    onClick={() => onUseItem(item.id)}
                                >
                                    USE
                                </button>
                            )}
                        </div>
                    ))}

                    {/* Empty slots */}
                    {Array(20 - (inventory?.length || 0)).fill(0).map((_, index) => (
                        <div key={`empty-${index}`} className="inventory-slot empty"></div>
                    ))}
                </div>
            </div>
        </div>
    );
}
