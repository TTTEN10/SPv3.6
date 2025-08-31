import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">
              <img src="/Alternative Logo6.png" alt="SafePsy Logo" width="216" height="50" />
            </div>
          </div>
          <div className="tagline">
            We protect your data so you can focus on your well-being.
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
