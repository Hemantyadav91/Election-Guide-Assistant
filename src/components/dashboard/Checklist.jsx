import './Checklist.css';

const Checklist = ({ items, stepKey, completedItems, onToggleItem }) => {
  if (!items || items.length === 0) return null;

  const totalItems = items.length;
  // Calculate completed count for this specific step
  const completedCount = items.filter((_, index) => completedItems[`${stepKey}-${index}`]).length;
  const progressPercentage = (completedCount / totalItems) * 100;

  return (
    <div className="step-checklist">
      <div className="checklist-header">
        <h3 className="checklist-title">Action Items</h3>
        <span className="checklist-progress-text">{completedCount} / {totalItems} Completed</span>
      </div>
      
      <div 
        className="checklist-progress-bar"
        role="progressbar"
        aria-valuenow={Math.round(progressPercentage)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Items completion progress"
      >
        <div 
          className="checklist-progress-fill" 
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <ul className="checklist-items">
        {items.map((item, index) => {
          const itemKey = `${stepKey}-${index}`;
          const isCompleted = !!completedItems[itemKey];
          
          return (
            <li key={itemKey} className={`checklist-item ${isCompleted ? 'completed' : ''}`}>
              <label className="checklist-label">
                <input 
                  type="checkbox" 
                  checked={isCompleted}
                  onChange={() => onToggleItem(itemKey)}
                  className="checklist-checkbox"
                  aria-label={`Mark "${item}" as complete`}
                />
                <span className="custom-checkbox">
                  {isCompleted && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  )}
                </span>
                <span className="checklist-text">{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Checklist;
