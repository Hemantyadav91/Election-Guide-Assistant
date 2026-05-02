import { useState, useEffect } from 'react';
import './SmartTips.css';

const SmartTips = ({ currentStep, activeTopic }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [tipContent, setTipContent] = useState('');

  useEffect(() => {
    // Determine new tip content
    let newTip = currentStep.tip;

    if (activeTopic === 'register' && currentStep.id === 'reg-1') {
      newTip = 'Eligibility Check: Always ensure your name is not already on another constituency\'s roll to avoid double registration.';
    } else if (activeTopic === 'voting' && currentStep.id === 'vote-2') {
      newTip = 'Smart Tip: Keep your phone away while inside the booth. Photography is strictly prohibited.';
    } else if (activeTopic === 'results') {
      newTip = 'Did you know? VVPAT slips are counted only in case of a dispute or for a mandatory 5 randomly selected polling stations per assembly segment.';
    }

    // Delay showing tip to allow fade-in effect when navigating
    const timer = setTimeout(() => {
      setTipContent(newTip);
      setIsVisible(true);
    }, 100);

    return () => {
      clearTimeout(timer);
      setIsVisible(false); // Cleanup hides it for the next effect
    };
  }, [currentStep, activeTopic]);

  if (!tipContent) return null;

  return (
    <div className={`smart-tip-container ${isVisible ? 'visible' : ''}`} aria-live="polite">
      <div className="smart-tip-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      </div>
      <div className="smart-tip-content">
        <strong>Pro Tip:</strong> {tipContent}
      </div>
    </div>
  );
};

export default SmartTips;
