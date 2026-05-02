import { useState, useEffect } from 'react';
import FlashcardItem from './FlashcardItem';
import { flashcardData } from '../../data/flashcardData';
import { loadState, saveState } from '../../utils/storage';
import './Flashcards.css';

const Flashcards = () => {
  const [category, setCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState(() => loadState('knownCards', []));
  const [shuffledCards, setShuffledCards] = useState(flashcardData);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    const newFiltered = newCategory === 'All' 
      ? flashcardData 
      : flashcardData.filter(card => card.category === newCategory);
    setShuffledCards(newFiltered);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  // Persistent storage for known cards
  useEffect(() => {
    saveState('knownCards', knownCards);
  }, [knownCards]);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
    }, 150);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const newShuffled = [...shuffledCards].sort(() => Math.random() - 0.5);
      setShuffledCards(newShuffled);
      setCurrentIndex(0);
    }, 150);
  };

  const toggleKnown = (e) => {
    e.stopPropagation();
    const cardId = shuffledCards[currentIndex].id;
    setKnownCards(prev => 
      prev.includes(cardId) 
        ? prev.filter(id => id !== cardId) 
        : [...prev, cardId]
    );
  };

  const handleResetFlashcards = () => {
    setKnownCards([]);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledCards(flashcardData);
    setCategory('All');
  };

  if (shuffledCards.length === 0) return null;

  const currentCard = shuffledCards[currentIndex];
  const isKnown = knownCards.includes(currentCard.id);
  const progress = ((currentIndex + 1) / shuffledCards.length) * 100;
  
  const categories = ['All', 'Voter Registration', 'Voting Process', 'EVM & VVPAT', 'Counting & Results'];

  return (
    <div className="flashcards-container fade-in">
      <div className="flashcards-header">
        <h2 className="flashcards-title">Interactive Learning</h2>
        <div className="category-filter">
          <select 
            value={category} 
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="category-select"
            aria-label="Filter cards by category"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      <div className="flashcard-progress">
        <div className="progress-text">Card {currentIndex + 1} of {shuffledCards.length}</div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="flashcard-view">
        <FlashcardItem 
          card={currentCard} 
          isFlipped={isFlipped} 
          onFlip={() => setIsFlipped(!isFlipped)} 
        />
      </div>

      <div className="flashcard-actions">
        <button 
          className={`btn-known ${isKnown ? 'known' : ''}`}
          onClick={toggleKnown}
          aria-label={isKnown ? "Mark as Review Again" : "Mark as Known"}
        >
          {isKnown ? (
            <><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg> Known</>
          ) : (
            "Mark as Known"
          )}
        </button>
        <div className="nav-controls">
          <button className="ctrl-btn" onClick={handlePrev} aria-label="Previous card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button className="ctrl-btn shuffle" onClick={handleShuffle} aria-label="Shuffle cards">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
          </button>
          <button className="ctrl-btn" onClick={handleNext} aria-label="Next card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </div>

      <div className="flashcards-stats">
        <span className="stat-item">Known: <strong>{knownCards.filter(id => flashcardData.some(c => c.id === id)).length}</strong></span>
        <span className="stat-item">Remaining: <strong>{flashcardData.length - knownCards.filter(id => flashcardData.some(c => c.id === id)).length}</strong></span>
        <button className="btn-reset-flash" onClick={handleResetFlashcards} aria-label="Reset flashcard progress">
          Reset Progress
        </button>
      </div>
    </div>
  );
};

export default Flashcards;
