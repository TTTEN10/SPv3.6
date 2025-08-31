import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WaitlistCTA from './components/WaitlistCTA';
import CoreValues from './components/CoreValues';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [email, setEmail] = useState('');

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    // Handle email submission logic here
    console.log('Email submitted:', email);
    alert('Thank you for joining our waitlist!');
    setEmail('');
  };

  return (
    <div className="App">
      <Header />
      <Hero />
      <WaitlistCTA email={email} setEmail={setEmail} onSubmit={handleEmailSubmit} />
      <CoreValues />
      <Footer />
    </div>
  );
}

export default App;
