import React, { useState } from 'react';
import './WorkingProcess.css';

const WorkingProcess = () => {
  const [expanded, setExpanded] = useState(0);

  const steps = [
    {
      id: 0,
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      id: 1,
      number: '02',
      title: 'Research and Strategy Development',
      description: 'Our team conducts comprehensive market research and competitor analysis to develop a data-driven strategy tailored to your unique needs.'
    },
    {
      id: 2,
      number: '03',
      title: 'Implementation',
      description: 'We execute the strategy with precision, implementing campaigns across various digital channels while maintaining consistent communication.'
    },
    {
      id: 3,
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'Continuous monitoring and optimization ensure your campaigns perform at peak efficiency, adapting to market changes and opportunities.'
    },
    {
      id: 4,
      number: '05',
      title: 'Reporting and Communication',
      description: 'Regular detailed reports keep you informed about campaign performance, ROI, and key metrics that matter to your business.'
    },
    {
      id: 5,
      number: '06',
      title: 'Continual Improvement',
      description: 'We believe in continuous improvement, constantly refining strategies and exploring new opportunities to drive even better results.'
    }
  ];

  const toggleStep = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <section className="working-process">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="highlight">Our Working</span>
            <span className="text"> Process</span>
          </h2>
        </div>
        <p className="section-description">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
        <div className="process-container">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`process-card ${expanded === step.id ? 'expanded' : ''} ${step.id === 0 ? 'first-card' : ''}`}
              onClick={() => toggleStep(step.id)}
            >
              <div className="process-content-wrapper">
                <div className="process-label">
                  <div className="process-number">{step.number}</div>
                  <h3 className="process-title">{step.title}</h3>
                </div>
                <div className="process-icon">
                  <div className="icon-circle">
                    <div className={`icon-symbol ${expanded === step.id ? 'minus' : 'plus'}`}>
                      <span className="icon-line horizontal"></span>
                      {!expanded && <span className="icon-line vertical"></span>}
                    </div>
                  </div>
                </div>
              </div>
              {expanded === step.id && (
                <>
                  <div className="process-divider"></div>
                  <p className="process-description">{step.description}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;

