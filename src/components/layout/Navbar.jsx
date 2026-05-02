import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHomeClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link 
          to="/" 
          className="navbar-logo" 
          onClick={handleHomeClick}
          aria-label="Election Guide Home"
        >
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          Election Guide
        </Link>

        <nav className="navbar-links" aria-label="Main Navigation">
          <Link to="/" className="nav-link" onClick={handleHomeClick}>Home</Link>
          <a href="/#how-it-works" className="nav-link">How It Works</a>
          <a href="/#features" className="nav-link">Features</a>
        </nav>

        <div className="navbar-actions">
          <Link to="/dashboard" className="btn btn-primary btn-sm">Start Guide</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
