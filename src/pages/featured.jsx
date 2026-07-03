import React from 'react';
import "../App.css";

const Featured = () => {
  const specs = [
    "CUSTOM OFFSET RANGE",
    "19\" - 24\" DIAMETERS",
    "PUNCTURE RESISTANCE TESTING"
  ];

  return (
    <section className="featured-section">
      {/* Dynamic Header exactly like Process section */}
      <div className="featured-header">
        <span className="featured-subtitle">FEATURED</span>
        <div className="featured-title-row">
          <h2 className="featured-main-title">Our Mansory</h2>
          <div className="featured-line"></div>
        </div>
      </div>

      {/* Main Feature Content Split Layout */}
      <div className="featured-content">
        <div className="featured-left">
          <img 
            src="src/assets/mclarenalloy.jpg" 
            alt="Forge Series One Featured Design" 
            className="featured-image"
          />
        </div>

        <div className="featured-right">
          <span className="content-badge">FEATURED DESIGN</span>
          <h3 className="content-title">Forge Series One</h3>
          <p className="content-description">
            Our flagship mono-block design. CNC machined from 6061-T6 aerospace-grade 
            aluminum for the ultimate strength-to-weight ratio.
          </p>

          <ul className="specs-list">
            {specs.map((spec, index) => (
              <li key={index} className="spec-item">
                <svg 
                  className="checkmark-icon" 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                {spec}
              </li>
            ))}
          </ul>

          <a href="#technical-specs" className="specs-link">
            View Technical Specs 
            <svg 
              className="arrow-diagonal"
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Featured;