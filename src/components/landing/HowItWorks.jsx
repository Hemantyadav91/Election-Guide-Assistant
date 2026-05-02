
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Choose a topic',
      description: 'Select whether you want to learn about registering to vote, the voting process, or how results are counted.'
    },
    {
      number: '02',
      title: 'Follow step-by-step guidance',
      description: 'Navigate through clear, easy-to-understand modules that explain each part of the process in simple terms.'
    },
    {
      number: '03',
      title: 'Understand easily',
      description: 'Review key takeaways and use our interactive features to ensure you are fully prepared for election day.'
    }
  ];

  return (
    <section className="section how-works" id="how-it-works">
      <div className="section-header fade-in">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Three simple steps to becoming an informed voter.</p>
      </div>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div className="step-card" key={index}>
            <div className="step-number">{step.number}</div>
            <div className="step-content">
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="step-connector" aria-hidden="true"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
