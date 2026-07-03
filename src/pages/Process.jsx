import React from 'react';
import "../App.css";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Select Brand",
      description: "Browse our exclusive catalog of elite manufacturers curated for performance and aesthetic excellence."
    },
    {
      number: "02",
      title: "Pick Fitment",
      description: "Utilize our precision configurator to ensure the perfect stance and technical compatibility for your specific model."
    },
    {
      number: "03",
      title: "Professional Installation",
      description: "White-glove service through our network of certified regional partners ensuring surgical accuracy in mounting."
    }
  ];

  return (
    <section className="process-section">
      <div className="process-header">
        <span className="process-subtitle">PROCESS</span>
        <div className="process-title-row">
          <h2 className="process-main-title">How it Works</h2>
          <div className="process-line"></div>
        </div>
      </div>

      <div className="process-grid">
        {steps.map((step, index) => (
          <div key={index} className="process-card">
            <span className="card-number">{step.number}</span>
            <h3 className="card-title">{step.title}</h3>
            <p className="card-description">{step.description}</p>
            <div className="card-arrow">
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;