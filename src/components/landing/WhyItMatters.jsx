
import './WhyItMatters.css';

const WhyItMatters = () => {
  const cards = [
    {
      title: "Voter Registration",
      description: "Many Indian citizens are unsure how to register. We break down the NVSP portal and Form 6 process.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
          <path d="m9 14 2 2 4-4"></path>
        </svg>
      )
    },
    {
      title: "Stronger Democracy",
      description: "Understanding the voting process is vital for the world's largest democracy. Every vote counts.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          <path d="m9 12 2 2 4-4"></path>
        </svg>
      )
    },
    {
      title: "Simplified Steps",
      description: "We translate complex election rules into easy-to-follow steps for first-time and veteran voters.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"></path>
          <path d="M5 3v4"></path>
          <path d="M19 17v4"></path>
          <path d="M3 5h4"></path>
          <path d="M17 19h4"></path>
        </svg>
      )
    }
  ];

  return (
    <section className="section why-matters" id="why-it-matters">
      <div className="section-header fade-in">
        <h2 className="section-title">Why This Guide Matters</h2>
        <p className="section-subtitle">Understanding your role in India's democratic process shouldn't be complicated.</p>
      </div>
      
      <div className="matters-grid">
        {cards.map((card, index) => (
          <div className="matter-card" key={index}>
            <div className="matter-icon">
              {card.icon}
            </div>
            <h3 className="matter-title">{card.title}</h3>
            <p className="matter-desc">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyItMatters;
