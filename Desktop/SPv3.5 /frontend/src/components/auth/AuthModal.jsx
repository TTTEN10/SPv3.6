import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Wallet, Mail, Shield, Zap, AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';

// AuthModalProps interface
// isOpen: boolean
// onClose: () => void  
// userType: 'patient' | 'therapist'
// onAuthSuccess?: (authData) => void

// FormErrors interface
// email?: string
// password?: string
// general?: string

const AuthModal = ({ isOpen, onClose, userType, onAuthSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }
    
    // Confirm password validation
    if (password !== confirmPassword) {
      newErrors.password = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWalletConnect = async () => {
    setLoading(true);
    setErrors({});
    
    try {
      // Check if Web3 is available
      if (typeof window.ethereum === 'undefined') {
        throw new Error('No Web3 wallet detected. Please install MetaMask or another Web3 wallet.');
      }
      
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (accounts.length === 0) {
        throw new Error('No accounts found. Please connect your wallet.');
      }
      
      setWalletConnected(true);
      setSuccess(true);
      
      // Call success callback if provided
      if (onAuthSuccess) {
        onAuthSuccess({
          type: 'wallet',
          address: accounts[0],
          userType
        });
      }
      
      // Close modal after a short delay to show success state
      setTimeout(() => {
        onClose();
      }, 1500);
      
    } catch (error) {
      setErrors({ general: error.message || 'Failed to connect wallet' });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      // Simulate API call
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          userType
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signup failed');
      }
      
      const authData = await response.json();
      setSuccess(true);
      
      // Call success callback if provided
      if (onAuthSuccess) {
        onAuthSuccess({
          type: 'email',
          email,
          userType,
          ...authData
        });
      }
      
      // Close modal after a short delay to show success state
      setTimeout(() => {
        onClose();
      }, 1500);
      
    } catch (error) {
      setErrors({ general: error.message || 'Signup failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    setSuccess(false);
    setWalletConnected(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl font-primary text-text-primary">
            {success ? (
              <div className="flex items-center justify-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                Success!
              </div>
            ) : (
              `Join SafePsy as ${userType === 'patient' ? 'Patient' : 'Therapist'}`
            )}
          </DialogTitle>
          <DialogDescription className="text-base font-secondary text-text-secondary">
            {success 
              ? 'Welcome to SafePsy! You can now access your secure account.'
              : 'Choose your preferred authentication method to get started securely.'
            }
          </DialogDescription>
        </DialogHeader>

        {errors.general && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{errors.general}</span>
          </div>
        )}

        {!success && (
          <Tabs defaultValue="web3" className="w-full">
          <TabsList className="grid grid-cols-2 mb-6">
            <TabsTrigger value="web3" className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Web3 Wallet
            </TabsTrigger>
            <TabsTrigger value="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email
            </TabsTrigger>
          </TabsList>

          <TabsContent value="web3" className="space-y-4">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg font-primary text-text-primary">
                  <Shield className="w-5 h-5 text-primary" />
                  Decentralized Identity
                </CardTitle>
                <CardDescription className="font-secondary text-text-secondary">
                  Connect your wallet to create a privacy-first decentralized identity (DID).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <Zap className="w-5 h-5 text-primary" />
                  <div className="text-sm">
                    <p className="font-medium font-secondary text-text-primary">Complete Privacy</p>
                    <p className="font-web-safe text-text-muted">Your identity stays pseudonymous</p>
                  </div>
                </div>
                
                <Button
                  onClick={handleWalletConnect}
                  disabled={loading}
                  className="w-full shadow-card hover:shadow-floating transition-bounce"
                >
                  {loading ? 'Connecting...' : walletConnected ? 'Connected!' : 'Connect Wallet'}
                </Button>

                <p className="text-xs font-web-safe text-text-muted text-center">
                  Supports MetaMask, WalletConnect, and Phantom wallets
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="w-5 h-5 text-accent" />
                  Traditional Signup
                </CardTitle>
                <CardDescription>
                  Create an account with your email address for easy access.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleEmailSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={errors.email ? 'border-red-500' : ''}
                      required
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Choose a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={errors.password ? 'border-red-500 pr-10' : 'pr-10'}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.password}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {userType === 'therapist' && (
                    <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                      <p className="text-sm text-warning-foreground font-medium">
                        Additional verification required
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Therapists must complete credential verification after signup
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full shadow-card hover:shadow-floating transition-bounce"
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          </Tabs>
        )}

        <div className="text-center pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;