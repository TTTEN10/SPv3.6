import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import DIDProfile from './components/DIDProfile';
import Index from './components/pages/Index';
import NotFound from './components/pages/NotFound';
import PatientDashboardPage from './components/pages/PatientDashboardPage';
import TherapistDashboardPage from './components/pages/TherapistDashboardPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/patient-dashboard" element={<PatientDashboardPage />} />
        <Route path="/therapist-dashboard" element={<TherapistDashboardPage />} />
        <Route path="/tos" element={<TermsOfService />} />
        <Route path="/security" element={<PrivacyPolicy />} />
        <Route path="/did-profile" element={<DIDProfileDemo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}


function DIDProfileDemo() {
  // Demo data - in a real app, this would come from authentication
  const demoUserAddress = "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"; // Example address
  const demoAuthToken = "demo-token"; // In real app, this would be a JWT token
  
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-center mb-2">DID Profile Demo</h1>
          <p className="text-muted-foreground text-center">
            This is a demonstration of the DID Profile component. 
            In a real application, user authentication would provide the actual address and token.
          </p>
        </div>
        
        <DIDProfile 
          userAddress={demoUserAddress}
          authToken={demoAuthToken}
          apiEndpoint="http://localhost:3001"
        />
        
        <div className="mt-8 text-center">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/'}
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
