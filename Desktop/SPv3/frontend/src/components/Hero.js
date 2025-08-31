import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-headline">
              Transforming Online Therapy with Privacy-First Innovation
            </h1>
            <p className="hero-description">
              Delivers a secure, AI-driven counseling platform built on blockchain and digital identity.
            </p>
          </div>
          <div className="hero-illustration">
            <img 
              src="/hero-illustration.jpg" 
              alt="Online therapy illustration showing monitor and smartphone with person" 
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
