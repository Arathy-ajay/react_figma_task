import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Search engine optimization',
      bgColor: 'white',
      titleColor: 'dark',
      highlightColor: 'primary',
      buttonTextColor: 'dark',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="60" r="25" stroke="currentColor" strokeWidth="2" fill="none"/>
          <line x1="115" y1="75" x2="140" y2="100" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="100" r="8" fill="currentColor"/>
          <circle cx="150" cy="100" r="8" fill="currentColor"/>
          <circle cx="100" cy="120" r="8" fill="currentColor"/>
          <line x1="50" y1="100" x2="100" y2="120" stroke="currentColor" strokeWidth="1.5"/>
          <line x1="100" y1="120" x2="150" y2="100" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="30" cy="30" r="3" fill="currentColor" opacity="0.6"/>
          <circle cx="170" cy="40" r="3" fill="currentColor" opacity="0.6"/>
          <circle cx="40" cy="140" r="3" fill="currentColor" opacity="0.6"/>
          <circle cx="80" cy="50" r="2" fill="currentColor" opacity="0.4"/>
          <path d="M90 45 Q95 50 100 45 Q105 50 110 45" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Pay-per-click advertising',
      bgColor: 'primary',
      titleColor: 'white',
      highlightColor: 'primary',
      buttonTextColor: 'white',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="30" width="120" height="80" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="50" cy="40" r="4" fill="currentColor"/>
          <circle cx="65" cy="40" r="4" fill="currentColor"/>
          <circle cx="80" cy="40" r="4" fill="currentColor"/>
          <circle cx="100" cy="70" r="15" fill="currentColor" opacity="0.3"/>
          <path d="M95 70 L105 70 M100 65 L100 75" stroke="currentColor" strokeWidth="2"/>
          <path d="M140 50 Q160 40 170 50 Q160 60 140 50" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="160" cy="30" r="8" fill="currentColor" opacity="0.5"/>
          <path d="M25 50 Q30 45 35 50 Q30 55 25 50" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Social Media Marketing',
      bgColor: 'dark',
      titleColor: 'white',
      highlightColor: 'white',
      buttonTextColor: 'white',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="50" y="40" width="100" height="70" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="100" cy="75" r="20" fill="currentColor" opacity="0.2"/>
          <circle cx="100" cy="75" r="12" fill="currentColor"/>
          <circle cx="100" cy="75" r="6" fill="currentColor" opacity="0.3"/>
          <path d="M30 50 L35 55 L40 50" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M160 50 L165 55 L170 50" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M30 100 L35 95 L40 100" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M160 100 L165 95 L170 100" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="60" cy="120" r="2" fill="currentColor"/>
          <circle cx="70" cy="120" r="2" fill="currentColor"/>
          <circle cx="80" cy="120" r="2" fill="currentColor"/>
          <circle cx="90" cy="120" r="2" fill="currentColor"/>
          <circle cx="100" cy="120" r="2" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 4,
      title: 'Email Marketing',
      bgColor: 'white',
      titleColor: 'dark',
      highlightColor: 'primary',
      buttonTextColor: 'dark',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="60" y="50" width="80" height="50" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
          <line x1="60" y1="50" x2="100" y2="75" stroke="currentColor" strokeWidth="2"/>
          <line x1="140" y1="50" x2="100" y2="75" stroke="currentColor" strokeWidth="2"/>
          <rect x="70" y="60" width="60" height="35" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <path d="M50 40 Q70 30 90 40" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="3,3"/>
          <path d="M110 40 Q130 30 150 40" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="3,3"/>
          <ellipse cx="100" cy="25" rx="30" ry="15" fill="currentColor" opacity="0.3"/>
          <circle cx="80" cy="30" r="2" fill="currentColor" opacity="0.6"/>
          <circle cx="120" cy="30" r="2" fill="currentColor" opacity="0.6"/>
          <circle cx="45" cy="60" r="2" fill="currentColor" opacity="0.4"/>
          <circle cx="155" cy="60" r="2" fill="currentColor" opacity="0.4"/>
        </svg>
      )
    },
    {
      id: 5,
      title: 'Content Creation',
      bgColor: 'primary',
      titleColor: 'white',
      highlightColor: 'primary',
      buttonTextColor: 'white',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="60" y="40" width="80" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <rect x="60" y="65" width="80" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <rect x="60" y="90" width="80" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <line x1="70" y1="50" x2="130" y2="50" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
          <line x1="70" y1="75" x2="130" y2="75" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
          <line x1="70" y1="100" x2="130" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
          <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.3"/>
          <circle cx="150" cy="50" r="8" fill="currentColor" opacity="0.3"/>
          <circle cx="100" cy="25" r="4" fill="currentColor" opacity="0.5"/>
        </svg>
      )
    },
    {
      id: 6,
      title: 'Analytics and Tracking',
      bgColor: 'dark',
      titleColor: 'white',
      highlightColor: 'primary',
      buttonTextColor: 'white',
      illustration: (
        <svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="30" width="50" height="80" rx="3" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
          <rect x="75" y="50" width="50" height="60" rx="3" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
          <rect x="110" y="40" width="50" height="70" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
          <line x1="50" y1="100" x2="60" y2="80" stroke="currentColor" strokeWidth="2"/>
          <line x1="60" y1="80" x2="70" y2="90" stroke="currentColor" strokeWidth="2"/>
          <line x1="70" y1="90" x2="80" y2="70" stroke="currentColor" strokeWidth="2"/>
          <line x1="80" y1="70" x2="90" y2="85" stroke="currentColor" strokeWidth="2"/>
          <circle cx="50" cy="100" r="3" fill="currentColor"/>
          <circle cx="60" cy="80" r="3" fill="currentColor"/>
          <circle cx="70" cy="90" r="3" fill="currentColor"/>
          <circle cx="80" cy="70" r="3" fill="currentColor"/>
          <circle cx="90" cy="85" r="3" fill="currentColor"/>
          <circle cx="135" cy="55" r="20" fill="currentColor" opacity="0.2"/>
          <circle cx="135" cy="55" r="12" fill="currentColor" opacity="0.3"/>
          <path d="M140 45 Q150 50 145 60 Q150 55 140 45" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      )
    }
  ];

  const renderTitle = (title, bgColor, highlightColor) => {
    const words = title.split(' ');
    const highlightBg = bgColor === 'primary' ? 'white' : highlightColor === 'primary' ? 'primary' : 'white';
    
    return (
      <div className="service-title-wrapper">
        {words.map((word, index) => (
          <span key={index} className={`service-title-word highlight-${highlightBg}`}>
            {word}
          </span>
        ))}
      </div>
    );
  };

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="highlight">Services</span>
          </h2>
        </div>
        <p className="section-description">
          At Positivus, we believe that success in the digital landscape requires 
          a comprehensive and strategic approach. Our team of experts works 
          collaboratively to deliver tailored solutions that drive real results.
        </p>
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card bg-${service.bgColor}`}
            >
              <div className="service-content">
                <div className="service-heading-link">
                  <div className="service-title-container">
                    {renderTitle(service.title, service.bgColor, service.highlightColor)}
                  </div>
                  <a href="#" className={`service-learn-more text-${service.buttonTextColor} bg-${service.bgColor}`}>
                    <span className="learn-more-icon">
                      <svg width="20" height="3" viewBox="0 0 20 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <line x1="0" y1="1.5" x2="20" y2="1.5" stroke="currentColor" strokeWidth="3"/>
                      </svg>
                    </span>
                    <span className="learn-more-text">Learn more</span>
                  </a>
                </div>
              </div>
              <div className={`service-illustration color-${service.titleColor}`}>
                {service.illustration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

