import React from 'react';
import { Button } from './ui/button';
import Footer from './Footer';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-lg text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Welcome to SafePsy ("we," "our," or "us"). These Terms of Service ("Terms") govern your use of our 
                decentralized identity platform designed for secure therapy and mental health services. SafePsy is 
                committed to ensuring data privacy through the best smart contract technology possible, in compliance 
                with RGPD (General Data Protection Regulation), ISO standards, APA (American Psychological Association) and 
                EFPA (European Federation of Psychologists' Associations).
              </p>
              <p className="text-gray-700 leading-relaxed">
                By accessing or using our platform, you agree to be bound by these Terms. If you disagree with any 
                part of these terms, you may not access the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Service Description</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy provides a comprehensive decentralized identity platform that includes:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Decentralized Identity (DID) management and verification</li>
                <li>Encrypted data storage using blockchain technology</li>
                <li>AI-powered therapy assistance and mental health support</li>
                <li>Secure communication channels for therapy sessions</li>
                <li>Privacy-first data handling and processing</li>
                <li>Compliance with international privacy and healthcare standards</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. User Responsibilities</h2>
              <p className="text-gray-700 leading-relaxed mb-4">As a user of SafePsy, you agree to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Provide accurate and truthful information during registration</li>
                <li>Maintain the security of your wallet credentials and private keys</li>
                <li>Use the platform only for legitimate mental health and therapy purposes</li>
                <li>Respect the privacy and confidentiality of other users</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Not engage in any fraudulent, illegal, or harmful activities</li>
                <li>Report any security vulnerabilities or suspicious activities</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Privacy and Data Protection</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy is built with privacy-by-design principles and complies with:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>RGPD:</strong> European General Data Protection Regulation compliance</li>
                <li><strong>ISO 27001:</strong> Information security management standards</li>
                <li><strong>ISO 27018:</strong> Cloud privacy protection standards</li>
                <li><strong>APA Guidelines:</strong> American Psychological Association ethical standards</li>
                <li><strong>EFPA Standards:</strong> European Federation of Psychologists' Associations guidelines</li>
                <li><strong>HIPAA:</strong> Health Insurance Portability and Accountability Act (where applicable)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                All personal and health data is encrypted using state-of-the-art cryptographic methods and stored 
                on decentralized networks to ensure maximum privacy and security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Smart Contract Technology</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy utilizes advanced smart contract technology to ensure:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Immutable and tamper-proof data records</li>
                <li>Decentralized identity verification</li>
                <li>Automated privacy controls and consent management</li>
                <li>Transparent and auditable data handling processes</li>
                <li>Cross-platform interoperability through DID standards</li>
                <li>Reduced reliance on centralized data storage</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The SafePsy platform, including its software, smart contracts, user interface, and documentation, 
                is protected by intellectual property laws. Users retain ownership of their personal data and 
                content, while SafePsy maintains rights to the platform technology and infrastructure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy provides the platform "as is" and disclaims all warranties. While we implement the highest 
                security standards, users acknowledge that no system is completely immune to risks. SafePsy shall 
                not be liable for any indirect, incidental, special, or consequential damages arising from the use 
                of our platform.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Service Availability</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy strives to maintain high availability but does not guarantee uninterrupted service. We may 
                perform maintenance, updates, or modifications that temporarily affect platform availability. Users 
                will be notified of planned maintenance when possible.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Termination</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Either party may terminate this agreement at any time. Upon termination, users may export their 
                data in accordance with applicable privacy regulations. SafePsy reserves the right to suspend or 
                terminate accounts that violate these Terms or engage in harmful activities.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Changes to Terms</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy may update these Terms periodically to reflect changes in our services, legal requirements, 
                or industry standards. Users will be notified of significant changes, and continued use of the 
                platform constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Governing Law</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                These Terms are governed by applicable international laws and regulations, with particular attention 
                to privacy and healthcare compliance requirements in the jurisdictions where SafePsy operates.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">12. Contact Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                For questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Email:</strong> legal@safepsy.com</p>
                <p className="text-gray-700"><strong>Website:</strong> www.safepsy.com</p>
                <p className="text-gray-700"><strong>Support:</strong> support@safepsy.com</p>
              </div>
            </section>

            <div className="text-center mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                By using SafePsy, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </p>
              <div className="mt-6">
                <Button 
                  onClick={() => window.history.back()} 
                  variant="outline"
                  className="mr-4"
                >
                  Go Back
                </Button>
                <Button 
                  onClick={() => window.location.href = '/'}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Return to Home
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsOfService;
