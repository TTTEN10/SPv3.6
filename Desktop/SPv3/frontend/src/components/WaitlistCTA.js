import React from 'react';
import './WaitlistCTA.css';

const WaitlistCTA = ({ email, setEmail, onSubmit }) => {
  return (
    <section className="waitlist-cta">
      <div className="container">
        <div className="waitlist-content">
          <div className="waitlist-text">
            <h2 className="waitlist-headline">Be the First to Know</h2>
            <p className="waitlist-description">Get early access to SafePsy's launch</p>
          </div>
          <form className="waitlist-form" onSubmit={onSubmit}>
            <input
              type="email"
              className="input email-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              Join our waitlist
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default WaitlistCTA;
