import { useState } from 'react';
import { Shield, Brain, Lock, Users, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import AuthModal from '../auth/AuthModal';
import Navigation from '../layout/Navigation';

const Index = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [authType, setAuthType] = useState('patient');

  const features = [
    {
      icon: Shield,
      title: 'Privacy-First Security',
      description: 'Your data stays private with decentralized identity and end-to-end encryption.',
    },
    {
      icon: Brain,
      title: 'AI-Enhanced Therapy',
      description: 'Intelligent journaling assistant and CBT-guided exercises tailored to your needs.',
    },
    {
      icon: Lock,
      title: 'Blockchain Verified',
      description: 'Immutable credential verification and secure data integrity on Solana.',
    },
    {
      icon: Users,
      title: 'Verified Therapists',
      description: 'Licensed professionals with on-chain credential verification.',
    },
    {
      icon: Calendar,
      title: 'Seamless Booking',
      description: 'Easy scheduling with integrated calendar and video session support.',
    },
    {
      icon: MessageCircle,
      title: 'Secure Communication',
      description: 'Encrypted chat and video sessions with complete confidentiality.',
    },
  ];

  const handleGetStarted = (type) => {
    setAuthType(type);
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="relative container max-w-7xl mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-primary text-white leading-tight">
                  Revolutionizing Therapy with{' '}
                  <span className="text-neutral-light">Privacy-First</span> Technology
                </h1>
                <p className="text-xl lg:text-2xl font-secondary text-white/90 leading-relaxed">
                  Secure, decentralized mental health support with AI-enhanced therapy sessions and blockchain-verified credentials.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  variant="hero"
                  onClick={() => handleGetStarted('patient')}
                  className="text-lg px-8 py-4"
                >
                  Start as Patient
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => handleGetStarted('therapist')}
                  className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10"
                >
                  Join as Therapist
                </Button>
              </div>

              <div className="flex items-center gap-4 text-white/80">
                <Shield className="w-5 h-5" />
                <span className="text-sm">100% Privacy Guaranteed</span>
                <Lock className="w-5 h-5 ml-4" />
                <span className="text-sm">Blockchain Secured</span>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl shadow-floating flex items-center justify-center">
                <div className="text-center text-white/80">
                  <Shield className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold">Privacy-First Therapy Platform</h3>
                  <p className="text-sm mt-2">Secure, decentralized mental health support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-primary text-text-primary mb-4">
              Why Choose SafePsy?
            </h2>
            <p className="text-xl font-secondary text-text-secondary max-w-3xl mx-auto">
              Advanced technology meets compassionate care in a platform designed for modern mental health needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-brand border-border/50 hover:shadow-floating transition-smooth hover:-translate-y-1 bg-card">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-primary text-text-primary">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base font-secondary text-text-secondary leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-primary text-text-primary">
              Ready to Transform Your Mental Health Journey?
            </h2>
            <p className="text-xl font-secondary text-text-secondary">
              Join thousands who trust SafePsy for secure, private, and effective therapy sessions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => handleGetStarted('patient')}
                className="text-lg px-8 py-4 shadow-card hover:shadow-floating transition-bounce hover:scale-105"
              >
                Get Started Today
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => handleGetStarted('therapist')}
                className="text-lg px-8 py-4 transition-bounce hover:scale-105"
              >
                Become a Therapist
              </Button>
            </div>
          </div>
        </div>
      </section>

      <AuthModal 
        isOpen={showAuth} 
        onClose={() => setShowAuth(false)}
        userType={authType}
      />
    </div>
  );
};

export default Index;
