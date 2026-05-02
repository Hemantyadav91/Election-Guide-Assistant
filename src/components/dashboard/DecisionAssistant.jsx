import { useState } from 'react';
import './DecisionAssistant.css';

const DecisionAssistant = ({ onDecision }) => {
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleDecision = (isRegistered) => {
    setHasAnswered(true);
    setTimeout(() => {
      onDecision(isRegistered);
    }, 400); // Wait for transition
  };

  if (hasAnswered) {
    return null; // or a small completed state
  }

  return (
    <div className="decision-assistant fade-in" aria-live="polite">
      <div className="decision-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      </div>
      <div className="decision-content">
        <h2 className="decision-question">Are you already registered to vote?</h2>
        <p className="decision-subtext">Let's personalize your guide based on where you are in the process.</p>
        <div className="decision-actions">
          <button 
            className="btn btn-primary" 
            onClick={() => handleDecision(true)}
            aria-label="Yes, I am registered"
          >
            Yes, I'm registered
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => handleDecision(false)}
            aria-label="No, I need to register"
          >
            No, I need to register
          </button>
        </div>
      </div>
    </div>
  );
};

export default DecisionAssistant;
