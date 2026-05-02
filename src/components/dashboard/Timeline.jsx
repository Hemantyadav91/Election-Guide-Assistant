import { memo } from 'react';
import './Timeline.css';

const Timeline = ({ activeTopic, onTopicChange }) => {
  const stages = [
    { id: 'register', label: 'Registration' },
    { id: 'campaign', label: 'Campaigning' },
    { id: 'voting', label: 'Voting Day' },
    { id: 'counting', label: 'Counting' },
    { id: 'results', label: 'Results' }
  ];

  const handleStageClick = (stageId) => {
    const validTopics = ['register', 'voting', 'results'];
    if (validTopics.includes(stageId)) {
      onTopicChange(stageId);
    }
  };

  const getStageStatus = (stageId) => {
    if (activeTopic === 'register' && stageId === 'register') return 'active';
    if (activeTopic === 'voting' && (stageId === 'register' || stageId === 'campaign')) return 'completed';
    if (activeTopic === 'voting' && stageId === 'voting') return 'active';
    if (activeTopic === 'results' && stageId !== 'results') return 'completed';
    if (activeTopic === 'results' && stageId === 'results') return 'active';
    return 'upcoming';
  };

  return (
    <div className="timeline-container" aria-label="Election Timeline">
      <div className="timeline-track" aria-hidden="true"></div>
      
      <div className="timeline-stages">
        {stages.map((stage) => {
          const status = getStageStatus(stage.id);
          const isClickable = ['register', 'voting', 'results'].includes(stage.id);
          
          return (
            <button 
              key={stage.id} 
              className={`timeline-stage ${status} ${isClickable ? 'clickable' : ''}`}
              onClick={() => handleStageClick(stage.id)}
              disabled={!isClickable}
              aria-label={`Go to ${stage.label} guide`}
            >
              <div className="stage-node">
                {status === 'completed' ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : (
                  <div className="stage-dot" aria-hidden="true"></div>
                )}
              </div>
              <span className="stage-label">{stage.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default memo(Timeline);
