import { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/layout/Sidebar';
import MobileHeader from '../components/layout/MobileHeader';
import Footer from '../components/layout/Footer';
import StepGuide from '../components/dashboard/StepGuide';
import Timeline from '../components/dashboard/Timeline';
import DecisionAssistant from '../components/dashboard/DecisionAssistant';
import AssistantModal from '../components/assistant/AssistantModal';
import Flashcards from '../components/dashboard/Flashcards';

import { loadState, saveState, clearState } from '../utils/storage';
import { mockSteps } from '../data/mockData';
import { loginAnonymously, trackEvent } from '../firebase';
import { saveProgress, loadProgress, logActivity } from '../services/firebaseService';

import './Dashboard.css';

const Dashboard = () => {
  const [activeTopic, setActiveTopic] = useState(() => loadState('topic', 'register'));
  const [currentStepIndex, setCurrentStepIndex] = useState(() => loadState('stepIndex', 0));
  const [completedItems, setCompletedItems] = useState(() => loadState('completedItems', {}));
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [userId, setUserId] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [saveStatus, setSaveStatus] = useState(''); // '', 'saving', 'saved', 'error'
  const [error, setError] = useState(null);

  /**
   * Initializes Auth and synchronizes cloud data on mount.
   */
  useEffect(() => {
    const initializeAppData = async () => {
      try {
        const user = await loginAnonymously();
        setUserId(user.uid);
        
        // Google Services Usage: Track Analytics Event
        trackEvent('session_start', { uid: user.uid });
        logActivity(user.uid, 'app_open');

        const cloudProgress = await loadProgress(user.uid);
        if (cloudProgress) {
          if (cloudProgress.activeTopic) setActiveTopic(cloudProgress.activeTopic);
          if (typeof cloudProgress.currentStepIndex === 'number') setCurrentStepIndex(cloudProgress.currentStepIndex);
          if (cloudProgress.completedItems) setCompletedItems(cloudProgress.completedItems);
        }
      } catch (err) {
        setError("Cloud sync unavailable. Progress will be saved locally.");
        setTimeout(() => setError(null), 5000);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAppData();
  }, []);

  /**
   * Persists progress and logs activity.
   */
  useEffect(() => {
    if (isInitializing || !userId) return;

    const persistProgress = async () => {
      if (activeTopic === 'flashcards') return;

      setSaveStatus('saving');
      
      const progressData = {
        activeTopic,
        currentStepIndex,
        completedItems,
        lastVisitedAt: new Date().toISOString()
      };

      saveState('topic', activeTopic);
      saveState('stepIndex', currentStepIndex);
      saveState('completedItems', completedItems);

      try {
        await saveProgress(userId, progressData);
        setSaveStatus('saved');
        const timer = setTimeout(() => setSaveStatus(''), 2000);
        return () => clearTimeout(timer);
      } catch (err) {
        setSaveStatus('error');
        setError("Progress failed to sync to cloud.");
        setTimeout(() => setError(null), 3000);
      }
    };

    persistProgress();
  }, [activeTopic, currentStepIndex, completedItems, userId, isInitializing]);

  const handleTopicChange = useCallback((topic) => {
    setActiveTopic(topic);
    setCurrentStepIndex(0);
    
    // Google Services Usage: Log Topic Change
    if (userId) {
      logActivity(userId, 'topic_change', { topic });
      trackEvent('view_topic', { topic_name: topic });
    }
  }, [userId]);

  const handleReset = useCallback(async () => {
    if (!window.confirm("Are you sure you want to start over? Your progress will be lost.")) return;

    setActiveTopic('register');
    setCurrentStepIndex(0);
    setCompletedItems({});
    clearState(['topic', 'stepIndex', 'completedItems', 'knownCards']);
    
    if (userId) {
      logActivity(userId, 'progress_reset');
      try {
        setSaveStatus('saving');
        await saveProgress(userId, {
          activeTopic: 'register',
          currentStepIndex: 0,
          completedItems: {}
        });
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(''), 2000);
      } catch {
        setSaveStatus('error');
        setError("Failed to reset cloud data.");
      }
    }
  }, [userId]);

  const handleDecision = useCallback((isRegistered) => {
    if (isRegistered) {
      setActiveTopic('voting');
      setCurrentStepIndex(0);
      if (userId) logActivity(userId, 'decision_made', { isRegistered: true });
    }
  }, [userId]);

  const handleToggleItem = useCallback((itemKey) => {
    setCompletedItems(prev => {
      const newState = { ...prev, [itemKey]: !prev[itemKey] };
      // Google Services Usage: Log Step Completion
      if (userId && !prev[itemKey]) {
        logActivity(userId, 'item_complete', { itemKey });
        trackEvent('step_completion', { step_id: itemKey });
      }
      return newState;
    });
  }, [userId]);

  const handleNextStep = useCallback(() => {
    if (currentStepIndex < mockSteps[activeTopic]?.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (userId) logActivity(userId, 'next_step', { topic: activeTopic, step: nextIndex });
    }
  }, [currentStepIndex, activeTopic, userId]);

  const handlePrevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  if (isInitializing) {
    return (
      <div className="loading-screen" role="alert" aria-busy="true">
        <div className="loader"></div>
        <p>Loading your progress...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      <MobileHeader onMenuToggle={() => setIsMobileMenuOpen(true)} />

      <Sidebar
        activeTopic={activeTopic}
        onTopicChange={handleTopicChange}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="dashboard-body">
        <main className={`dashboard-main fade-in ${activeTopic === 'flashcards' ? 'is-flashcard-mode' : ''}`}>
          
          <div className="dashboard-header">
            <div className="header-top">
              <div>
                <h1 className="dashboard-title">Indian Election Guide</h1>
                <p className="dashboard-subtitle">A step-by-step assistant for the democratic process</p>
                {userId && (
                  <div className="user-badge" aria-label="Authenticated Session">
                    <span className="badge-dot"></span>
                    Session Active: {userId.substring(0, 8)}...
                  </div>
                )}
              </div>
              <div className="header-actions">
                {saveStatus === 'saving' && <span className="save-indicator saving">Saving...</span>}
                {saveStatus === 'saved' && <span className="save-indicator saved">Progress Saved</span>}
                {saveStatus === 'error' && <span className="save-indicator error">Save Failed</span>}
                
                {activeTopic !== 'flashcards' && (
                  <button 
                    className="btn btn-secondary reset-btn" 
                    onClick={handleReset}
                    aria-label="Reset all progress and start over"
                  >
                    Start Over
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="dashboard-content">
            <div className="dashboard-left">
              {activeTopic === 'flashcards' ? (
                <Flashcards />
              ) : (
                <>
                  {activeTopic === 'register' && currentStepIndex === 0 && (
                    <DecisionAssistant onDecision={handleDecision} />
                  )}
                  
                  <Timeline activeTopic={activeTopic} onTopicChange={handleTopicChange} />
                  <StepGuide
                    activeTopic={activeTopic}
                    onTopicChange={handleTopicChange}
                    steps={mockSteps[activeTopic]}
                    currentStepIndex={currentStepIndex}
                    onNext={handleNextStep}
                    onPrev={handlePrevStep}
                    completedItems={completedItems}
                    onToggleItem={handleToggleItem}
                  />
                </>
              )}
            </div>
          </div>

        </main>

        <Footer />
      </div>

      {error && (
        <div className="toast-notification error" role="alert">
          {error}
        </div>
      )}

      <AssistantModal userId={userId} />
    </div>
  );
};

export default Dashboard;

