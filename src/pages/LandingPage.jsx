import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import WhyItMatters from '../components/landing/WhyItMatters';
import HowItWorks from '../components/landing/HowItWorks';
import Features from '../components/landing/Features';
import CTA from '../components/landing/CTA';
import Footer from '../components/layout/Footer';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <main>
        <Hero />
        
        {/* Who Is This For Section */}
        <section className="section target-audience" id="who-is-this-for">
          <div className="container">
            <h2 className="section-title">Who Is This For?</h2>
            <div className="audience-grid">
              <div className="audience-card">
                <div className="audience-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
                  </svg>
                </div>
                <h3>First-time Voters</h3>
                <p>Just turned 18? Learn how to get your first Voter ID and cast your first vote.</p>
              </div>
              <div className="audience-card">
                <div className="audience-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <h3>Students</h3>
                <p>Perfect for students learning about Indian civics and the democratic process.</p>
              </div>
              <div className="audience-card">
                <div className="audience-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                </div>
                <h3>Anyone Confused</h3>
                <p>If you're unsure about NVSP, Form 6, or EVMs, this guide is for you.</p>
              </div>
            </div>
          </div>
        </section>

        <WhyItMatters />
        <HowItWorks />

        {/* Key Terms Section */}
        <section className="section key-terms" id="key-terms">
          <div className="container">
            <div className="terms-container">
              <h2 className="section-title">Key Election Terms</h2>
              <div className="terms-grid">
                <div className="term-item">
                  <span className="term-name">EPIC</span>
                  <span className="term-divider">→</span>
                  <span className="term-desc">Your official Voter ID card</span>
                </div>
                <div className="term-item">
                  <span className="term-name">EVM</span>
                  <span className="term-divider">→</span>
                  <span className="term-desc">Electronic Voting Machine used at booths</span>
                </div>
                <div className="term-item">
                  <span className="term-name">Polling Booth</span>
                  <span className="term-divider">→</span>
                  <span className="term-desc">The local place where you go to vote</span>
                </div>
                <div className="term-item">
                  <span className="term-name">NVSP</span>
                  <span className="term-divider">→</span>
                  <span className="term-desc">Official online voter registration portal</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Features />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
