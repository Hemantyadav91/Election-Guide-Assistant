import { useState, useRef, useEffect } from 'react';
import './AssistantModal.css';
import { mockQuestions } from '../../data/mockData';
import { trackEvent } from '../../firebase';
import { logActivity } from '../../services/firebaseService';

const AssistantModal = ({ userId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "Hi! I'm Sahayak, your AI election guide. Ask me anything about voter registration, ID documents, or polling booths." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  // Google Services Usage: Track Assistant Open only once
  useEffect(() => {
    if (isOpen && userId) {
      trackEvent('open_assistant');
      logActivity(userId, 'assistant_open');
    }
  }, [isOpen, userId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    
    // Google Services Usage: Track Assistant Message
    if (userId) {
      trackEvent('assistant_message', { query_length: input.length });
      logActivity(userId, 'assistant_query', { query: input.substring(0, 100) });
    }

    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const lowerInput = userMessage.text.toLowerCase();
      let botResponse = "I'm not sure about that. Try asking about 'registration', 'documents', or 'voting process'.";

      // Simple keyword matching for predefined responses
      if (lowerInput.includes('register') || lowerInput.includes('apply')) {
        botResponse = "To register, you need to be an Indian citizen, 18+ years old. You can apply via the NVSP portal using Form 6.";
      } else if (lowerInput.includes('document') || lowerInput.includes('id')) {
        botResponse = "You'll need proof of age (like a Birth Certificate or 10th Marksheet), proof of address (like Aadhaar or Passport), and a passport-size photo.";
      } else if (lowerInput.includes('epic')) {
        botResponse = mockQuestions.find(q => q.id === 'q1')?.answer || "EPIC is your Voter ID card.";
      } else if (lowerInput.includes('where') || lowerInput.includes('booth') || lowerInput.includes('voting')) {
        botResponse = "You can find your polling booth on the NVSP website or by texting your EPIC number to 1950.";
      }

      setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        className={`assistant-fab ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        )}
      </button>

      {/* Slide-over Chat Panel */}
      <div className={`assistant-panel-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} aria-hidden="true"></div>
      
      <div className={`assistant-panel ${isOpen ? 'open' : ''}`} role="dialog" aria-label="AI Assistant Chat">
        <div className="assistant-panel-header">
          <div className="assistant-profile">
            <div className="assistant-avatar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <h3 className="assistant-name">Sahayak AI</h3>
              <span className="assistant-status">Online</span>
            </div>
          </div>
          <button className="assistant-close-btn" onClick={() => setIsOpen(false)} aria-label="Close panel">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="assistant-chat-messages" aria-live="polite">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.type}`}>
              {msg.type === 'bot' && (
                <div className="message-avatar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
              )}
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message bot typing">
              <div className="message-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div className="message-bubble typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form className="assistant-chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Sahayak..."
            className="chat-input"
            aria-label="Ask the AI assistant a question"
          />
          <button type="submit" className="chat-send-btn" disabled={!input.trim()} aria-label="Send message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </>
  );
};

export default AssistantModal;
