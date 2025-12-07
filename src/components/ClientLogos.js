import React from 'react';
import './ClientLogos.css';

const ClientLogos = () => {
  const logos = ['amazon', 'Dribbble', 'HubSpot', 'Notion', 'NETFLIX', 'zoom'];

  return (
    <section className="client-logos">
      <div className="container">
        <div className="logos-grid">
          {logos.map((logo, index) => (
            <div key={index} className="logo-item">
              <span className="logo-name">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;

