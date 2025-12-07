import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-logo">
            <div className="logo">
              <span className="logo-p">P</span>
              <span className="logo-star">★</span>
              <span className="logo-text">ositivus</span>
            </div>
            <div className="footer-contact">
              <p>Email: info@positivus.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Business St, Suite 100, City, State 12345</p>
            </div>
          </div>
          <div className="footer-section footer-nav">
            <h4>Navigation</h4>
            <nav className="footer-links">
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#cases">Case Studies</a>
              <a href="#blog">Blog</a>
              <a href="#contact">Contact Us</a>
            </nav>
          </div>
          <div className="footer-section footer-newsletter">
            <h4>Newsletter</h4>
            <p>Stay updated with our latest news and updates.</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Email"
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-secondary">Subscribe now</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-social">
            <a href="#" className="social-icon">f</a>
            <a href="#" className="social-icon">t</a>
            <a href="#" className="social-icon">i</a>
          </div>
          <div className="footer-copyright">
            <p>© 2023 Positivus. All Rights Reserved.</p>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

