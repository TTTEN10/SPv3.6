import React from 'react';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">SafePsy</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Privacy-first decentralized identity platform for secure therapy and mental health services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.location.href = '/tos'}
                className="text-gray-600 hover:text-blue-600 p-0 h-auto justify-start"
              >
                Terms of Service
              </Button>
              <br />
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.location.href = '/security'}
                className="text-gray-600 hover:text-green-600 p-0 h-auto justify-start"
              >
                Privacy & Security
              </Button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Email: support@safepsy.com</p>
              <p>Privacy: privacy@safepsy.com</p>
              <p>Security: security@safepsy.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} SafePsy. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-xs text-gray-500">
                Compliant with RGPD, ISO, APA, EFPA standards
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
