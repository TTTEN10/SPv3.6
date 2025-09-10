import React from 'react';
import { Button } from './ui/button';
import Footer from './Footer';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy & Security</h1>
            <p className="text-lg text-gray-600">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Our Commitment to Privacy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy is built on the fundamental principle of privacy-by-design. We are committed to ensuring 
                data privacy through the best smart contract technology possible, complying with RGPD (General 
                Data Protection Regulation), ISO standards, APA (American Psychological Association), EFPA 
                (European Federation of Psychologists' Associations), and similar regulatory organizations.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This Privacy Policy explains how we collect, use, protect, and share your information when you 
                use our decentralized identity platform for mental health and therapy services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-700 mb-3">2.1 Personal Information</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>Decentralized Identity (DID) information</li>
                <li>Wallet addresses and blockchain identifiers</li>
                <li>Contact information (email, if provided)</li>
                <li>Mental health and therapy-related data (encrypted)</li>
                <li>Usage patterns and platform interactions</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-700 mb-3">2.2 Technical Information</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>IP addresses (anonymized)</li>
                <li>Browser type and version</li>
                <li>Device information</li>
                <li>Smart contract interaction logs</li>
                <li>Security and authentication data</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-700 mb-3">2.3 Health Information</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                All mental health and therapy-related information is encrypted using advanced cryptographic 
                methods and stored on decentralized networks. This data is never stored in plain text and 
                is only accessible through your private keys.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Provide and maintain our decentralized identity services</li>
                <li>Enable secure therapy and mental health support</li>
                <li>Verify your identity through DID protocols</li>
                <li>Ensure platform security and prevent fraud</li>
                <li>Comply with legal and regulatory requirements</li>
                <li>Improve our services and user experience</li>
                <li>Provide customer support and technical assistance</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Data Protection Standards</h2>
              
              <h3 className="text-xl font-semibold text-gray-700 mb-3">4.1 Regulatory Compliance</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 font-semibold mb-2">We comply with the following standards:</p>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  <li><strong>RGPD:</strong> European General Data Protection Regulation</li>
                  <li><strong>ISO 27001:</strong> Information security management systems</li>
                  <li><strong>ISO 27018:</strong> Cloud privacy protection</li>
                  <li><strong>ISO 27017:</strong> Cloud security controls</li>
                  <li><strong>APA Guidelines:</strong> American Psychological Association ethical standards</li>
                  <li><strong>EFPA Standards:</strong> European Federation of Psychologists' Associations</li>
                  <li><strong>HIPAA:</strong> Health Insurance Portability and Accountability Act</li>
                </ul>
              </div>

              <h3 className="text-xl font-semibold text-gray-700 mb-3">4.2 Smart Contract Security</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>All data is encrypted using AES-256 encryption</li>
                <li>Private keys are never stored on our servers</li>
                <li>Smart contracts are audited by third-party security firms</li>
                <li>Decentralized storage prevents single points of failure</li>
                <li>Immutable blockchain records ensure data integrity</li>
                <li>Zero-knowledge proofs protect sensitive information</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Data Sharing and Disclosure</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy operates on a privacy-first principle. We do not sell, trade, or rent your personal 
                information to third parties. We may share information only in the following limited circumstances:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations or court orders</li>
                <li>To protect our rights, property, or safety</li>
                <li>To prevent fraud or security threats</li>
                <li>With trusted service providers under strict confidentiality agreements</li>
                <li>In case of emergency situations involving imminent harm</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Your Rights and Controls</h2>
              
              <h3 className="text-xl font-semibold text-gray-700 mb-3">6.1 Data Subject Rights (RGPD)</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li><strong>Right to Access:</strong> Request copies of your personal data</li>
                <li><strong>Right to Rectification:</strong> Correct inaccurate or incomplete data</li>
                <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
                <li><strong>Right to Portability:</strong> Export your data in a structured format</li>
                <li><strong>Right to Restriction:</strong> Limit how we process your data</li>
                <li><strong>Right to Object:</strong> Object to certain types of processing</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-700 mb-3">6.2 Technical Controls</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Full control over your private keys and DID</li>
                <li>Ability to revoke access permissions at any time</li>
                <li>Option to delete your account and associated data</li>
                <li>Transparent data processing through blockchain records</li>
                <li>Self-sovereign identity management</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Security Measures</h2>
              
              <h3 className="text-xl font-semibold text-gray-700 mb-3">7.1 Technical Safeguards</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                <li>End-to-end encryption for all data transmission</li>
                <li>Multi-signature authentication for sensitive operations</li>
                <li>Regular security audits and penetration testing</li>
                <li>Hardware security modules for key management</li>
                <li>Distributed denial-of-service (DDoS) protection</li>
                <li>Secure coding practices and vulnerability management</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-700 mb-3">7.2 Organizational Safeguards</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Employee training on privacy and security</li>
                <li>Strict access controls and role-based permissions</li>
                <li>Regular compliance assessments and audits</li>
                <li>Incident response and breach notification procedures</li>
                <li>Privacy impact assessments for new features</li>
                <li>Data minimization and purpose limitation principles</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Data Retention</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We retain your information only as long as necessary to provide our services and comply with 
                legal obligations. Health-related data is retained according to applicable healthcare regulations, 
                typically 7-10 years, but you can request deletion at any time.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Blockchain records are immutable by design, but we implement privacy-preserving techniques 
                such as zero-knowledge proofs to minimize data exposure while maintaining audit trails.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. International Data Transfers</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy operates on decentralized networks that may involve international data transfers. 
                We ensure adequate protection through:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Standard contractual clauses approved by the European Commission</li>
                <li>Adequacy decisions by relevant data protection authorities</li>
                <li>Binding corporate rules for internal transfers</li>
                <li>Certification schemes and codes of conduct</li>
                <li>Encryption and pseudonymization techniques</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                SafePsy is not intended for children under 13 years of age. We do not knowingly collect 
                personal information from children under 13. If we become aware that we have collected 
                such information, we will take steps to delete it promptly.
              </p>
              <p className="text-gray-700 leading-relaxed">
                For users between 13-18, we require parental consent and implement additional privacy 
                protections in accordance with applicable laws.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Changes to This Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We may update this Privacy Policy periodically to reflect changes in our practices, 
                technology, or legal requirements. We will notify users of significant changes through 
                the platform and, when required, obtain explicit consent for material changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">12. Contact Information</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                For questions about this Privacy Policy or to exercise your rights, please contact us:
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <p className="text-gray-700"><strong>Data Protection Officer:</strong> dpo@safepsy.com</p>
                <p className="text-gray-700"><strong>Privacy Inquiries:</strong> privacy@safepsy.com</p>
                <p className="text-gray-700"><strong>Security Issues:</strong> security@safepsy.com</p>
                <p className="text-gray-700"><strong>General Support:</strong> support@safepsy.com</p>
                <p className="text-gray-700"><strong>Website:</strong> www.safepsy.com</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">13. Regulatory Authorities</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                You have the right to lodge a complaint with your local data protection authority if you 
                believe we have not handled your personal data in accordance with applicable privacy laws.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-700 text-sm">
                  <strong>Note:</strong> This Privacy Policy is designed to meet the highest international 
                  standards for privacy and data protection. SafePsy's decentralized architecture provides 
                  additional layers of privacy protection not available in traditional centralized systems.
                </p>
              </div>
            </section>

            <div className="text-center mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                By using SafePsy, you acknowledge that you have read, understood, and agree to this Privacy Policy.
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

export default PrivacyPolicy;
