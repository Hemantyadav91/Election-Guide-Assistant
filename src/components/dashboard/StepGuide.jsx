import { useState } from 'react';
import SmartTips from './SmartTips';
import Checklist from './Checklist';
import './StepGuide.css';

const StepGuide = ({ activeTopic, onTopicChange, steps, currentStepIndex, onNext, onPrev, completedItems, onToggleItem }) => {
  const [feedback, setFeedback] = useState('');

  const topics = [
    { id: 'register', label: 'Register as a Voter' },
    { id: 'voting', label: 'Voting Day Process' },
    { id: 'results', label: 'Election Results' }
  ];

  const progress = ((currentStepIndex + 1) / steps.length) * 100;
  const currentStep = steps[currentStepIndex];
  const stepKey = `${activeTopic}-${currentStep.id}`;

  const handleNext = () => {
    // Show temporary feedback then move next
    setFeedback('Great! Next, you need to...');
    setTimeout(() => {
      setFeedback('');
      onNext();
    }, 400);
  };

  return (
    <section className="step-guide" aria-label="Interactive Step Guide">
      <div className="topic-selector" role="tablist">
        {topics.map(topic => (
          <button
            key={topic.id}
            role="tab"
            aria-selected={activeTopic === topic.id}
            className={`topic-tab ${activeTopic === topic.id ? 'active' : ''}`}
            onClick={() => onTopicChange(topic.id)}
          >
            {topic.label}
          </button>
        ))}
      </div>

      <div 
        className="progress-bar-container" 
        role="progressbar" 
        aria-valuenow={Math.round(progress)} 
        aria-valuemin="0" 
        aria-valuemax="100"
        aria-label="Topic progress"
      >
        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="step-content-card fade-in" key={stepKey}>
        <div className="step-header">
          <div className="step-badge">Step {currentStepIndex + 1} of {steps.length}</div>
        </div>
        
        <h2 className="step-title">{currentStep.title}</h2>
        <p className="step-description">{currentStep.description}</p>
        
        <Checklist 
          items={currentStep.checklist} 
          stepKey={stepKey} 
          completedItems={completedItems} 
          onToggleItem={onToggleItem} 
        />

        <SmartTips currentStep={currentStep} activeTopic={activeTopic} />

        {feedback && <div className="feedback-message fade-in" aria-live="polite">{feedback}</div>}
        
        <div className="step-navigation">
          <button 
            className="btn btn-secondary nav-btn" 
            onClick={onPrev} 
            disabled={currentStepIndex === 0}
            aria-label="Previous Step"
          >
            Previous Step
          </button>
          <button 
            className="btn btn-primary nav-btn" 
            onClick={handleNext} 
            disabled={currentStepIndex === steps.length - 1}
            aria-label="Next Step"
          >
            Next Step
          </button>
        </div>
      </div>
    </section>
  );
};

export default StepGuide;
