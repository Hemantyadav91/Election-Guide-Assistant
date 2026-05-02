
import { Link } from 'react-router-dom';
import './Hero.css';
import heroIllustration from '../../assets/hero-blue.png';

const Hero = () => {
  return (
    <section className="hero fade-in" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="trust-line" aria-hidden="true">
            <span className="trust-dot"></span>
            Based on the Election Commission of India guidelines
          </div>
          <h1 className="hero-title">
            <span className="desktop-only">Understand How Voting Works in India — Step-by-Step</span>
            <span className="mobile-only">Voting in India, Simplified Step-by-Step</span>
          </h1>
          <p className="hero-subtitle">
            <span className="desktop-only">
              A simple, interactive guide to help you navigate voter registration, polling day procedures, and the certification of election results in India.
            </span>
            <span className="mobile-only">
              Your interactive guide to voter registration, EPIC ID, and polling booth procedures.
            </span>
          </p>
          
          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary hero-btn" aria-label="Start Voting Guide">
              Start Voting Guide
            </Link>
            <div className="trust-badges-inline">
              <span className="badge-item">Simple</span>
              <span className="badge-divider">•</span>
              <span className="badge-item">Clear</span>
              <span className="badge-divider">•</span>
              <span className="badge-item">Beginner-Friendly</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Election Guide Visualization">
          <div className="hero-image-container">
            <img 
              src={heroIllustration} 
              alt="Indian Election Guide Illustration" 
              className="hero-main-image"
            />
            <div className="hero-step-preview">
              <div className="preview-card">
                <span className="preview-number">01</span>
                <span className="preview-text">Register via NVSP</span>
              </div>
              <div className="preview-card">
                <span className="preview-number">02</span>
                <span className="preview-text">Get EPIC (Voter ID)</span>
              </div>
              <div className="preview-card">
                <span className="preview-number">03</span>
                <span className="preview-text">Vote using EVM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Hero;
