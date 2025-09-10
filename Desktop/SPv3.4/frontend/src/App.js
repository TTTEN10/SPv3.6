import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Button } from './components/ui/button';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>SafePsy Frontend</h1>
        <p>Mental Health & DID Management Platform</p>
        <div className="flex gap-4 mt-4">
          <Button>Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="destructive">Destructive Button</Button>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tos" element={<TermsOfService />} />
          <Route path="/security" element={<PrivacyPolicy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Home() {
  return (
    <div className="home">
      <h2>Welcome to SafePsy</h2>
      <p>Your secure mental health companion</p>
      <div className="mt-4">
        <Button size="lg">Get Started</Button>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Legal & Privacy</h3>
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/tos'}
            className="text-blue-600 border-blue-600 hover:bg-blue-50"
          >
            Terms of Service
          </Button>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/security'}
            className="text-green-600 border-green-600 hover:bg-green-50"
          >
            Privacy & Security
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
