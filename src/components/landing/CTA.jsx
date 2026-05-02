
import { Link } from 'react-router-dom';
import './CTA.css';

const CTA = () => {
  return (
    <section className="section cta" id="cta">
      <div className="cta-container fade-in">
        <h2 className="cta-title">Ready to understand how voting works in India?</h2>
        <p className="cta-subtitle">
          Join thousands of other Indian citizens who have simplified their voting experience.
        </p>
        <Link to="/dashboard" className="btn cta-btn">Start Step-by-Step Guide</Link>
      </div>
    </section>
  );
};

export default CTA;
