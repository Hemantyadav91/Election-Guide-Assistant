
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            Election Guide
          </div>
          <p className="footer-desc">
            Simplifying the election process for everyone.
          </p>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Election Guide Assistant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
