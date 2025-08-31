import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-heading">Contact</h3>
            <div className="contact-links">
              <a href="mailto:contact@safepsy.com" className="contact-link">
                contact@safepsy.com
              </a>
              <a href="https://instagram.com/safepsy" className="contact-link" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href="https://linkedin.com/company/safepsy" className="contact-link" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">
            © 2024 SafePsy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
