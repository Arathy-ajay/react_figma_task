import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-p">P</span>
            <span className="logo-star">★</span>
            <span className="logo-text">ositivus</span>
          </div>
          <nav className="nav">
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#cases">Case Studies</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact Us</a>
          </nav>
          <button className="btn btn-request">Request a Quote</button>
        </div>
      </div>
    </header>
  );
};

export default Header;

