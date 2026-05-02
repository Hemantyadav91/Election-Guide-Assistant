import './Flashcards.css';

const FlashcardItem = ({ card, isFlipped, onFlip }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onFlip();
    }
  };

  return (
    <div 
      className={`flashcard-item ${isFlipped ? 'flipped' : ''}`}
      onClick={onFlip}
      onKeyDown={handleKeyDown}
      tabIndex="0"
      role="button"
      aria-label={`Flashcard: ${card.question}. Click to see answer.`}
    >
      <div className="flashcard-inner">
        {/* Front of Card */}
        <div className="flashcard-front">
          <div className="card-tag">{card.importance}</div>
          <div className="card-category">{card.category}</div>
          <h3 className="card-question">{card.question}</h3>
          <div className="card-hint">Click or press Space to flip</div>
        </div>

        {/* Back of Card */}
        <div className="flashcard-back">
          <div className="card-category">{card.category}</div>
          <p className="card-answer">{card.answer}</p>
          <div className="card-hint">Click to flip back</div>
        </div>
      </div>
    </div>
  );
};

export default FlashcardItem;
