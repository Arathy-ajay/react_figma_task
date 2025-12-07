import React from 'react';
import './CaseStudies.css';

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      text: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.'
    },
    {
      id: 2,
      text: 'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.'
    },
    {
      id: 3,
      text: 'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.'
    }
  ];

  return (
    <section className="case-studies" id="cases">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="highlight">Case Studies</span>
          </h2>
        </div>
        <p className="section-description">
          Explore Real-Life Examples of Our Proven Digital Marketing Success
        </p>
        <div className="case-studies-container">
          {caseStudies.map((study) => (
            <div key={study.id} className="case-study-card">
              <p>{study.text}</p>
              <a href="#" className="case-study-link">
                <span className="link-text">Learn more</span>
                <span className="link-icon">
                  <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20.5" cy="20.5" r="20.5" fill="#191A23"/>
                    <path d="M14 20.5L25 20.5M25 20.5L21.5 17M25 20.5L21.5 24" stroke="#B9FF66" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

