# SafePsy Legal Pages

This document describes the legal pages implemented for the SafePsy platform.

## Overview

SafePsy has implemented comprehensive Terms of Service and Privacy Policy pages that emphasize the platform's commitment to data privacy through advanced smart contract technology, complying with international standards including RGPD, ISO, APA, and EFPA.

## Pages Implemented

### 1. Terms of Service (`/tos`)
- **Route**: `www.safepsy.com/tos`
- **Component**: `TermsOfService.jsx`
- **Content**: Comprehensive terms covering:
  - Service description and DID management
  - User responsibilities and obligations
  - Privacy and data protection compliance
  - Smart contract technology details
  - Intellectual property rights
  - Limitation of liability
  - Service availability and termination
  - Governing law and contact information

### 2. Privacy Policy & Security (`/security`)
- **Route**: `www.safepsy.com/security`
- **Component**: `PrivacyPolicy.jsx`
- **Content**: Detailed privacy policy covering:
  - Data collection and usage
  - Regulatory compliance (RGPD, ISO, APA, EFPA, HIPAA)
  - Smart contract security measures
  - Data sharing and disclosure policies
  - User rights and controls
  - Security safeguards (technical and organizational)
  - Data retention and international transfers
  - Children's privacy protection
  - Contact information for privacy inquiries

## Key Features

### Compliance Standards
Both pages explicitly mention compliance with:
- **RGPD**: European General Data Protection Regulation
- **ISO 27001**: Information security management systems
- **ISO 27018**: Cloud privacy protection
- **ISO 27017**: Cloud security controls
- **APA**: American Psychological Association guidelines
- **EFPA**: European Federation of Psychologists' Associations
- **HIPAA**: Health Insurance Portability and Accountability Act

### Smart Contract Technology
The pages highlight SafePsy's use of:
- Decentralized Identity (DID) management
- Encrypted data storage using blockchain technology
- AES-256 encryption for all data
- Zero-knowledge proofs for privacy
- Immutable blockchain records
- Multi-signature authentication

### User Experience
- Responsive design with Tailwind CSS
- Professional layout with clear typography
- Easy navigation with "Go Back" and "Return to Home" buttons
- Consistent footer with contact information
- Mobile-friendly design

## Navigation

### Home Page Integration
The home page includes:
- Quick access buttons to both legal pages
- Footer with links to Terms of Service and Privacy Policy
- Contact information for different types of inquiries

### Footer Component
A reusable footer component (`Footer.jsx`) provides:
- Company information
- Quick links to legal pages
- Contact information
- Compliance statement

## File Structure

```
frontend/src/
├── components/
│   ├── TermsOfService.jsx    # Terms of Service page
│   ├── PrivacyPolicy.jsx     # Privacy Policy page
│   ├── Footer.jsx            # Reusable footer component
│   └── ui/
│       └── button.jsx         # UI button component
├── App.js                    # Main app with routing
└── ...
```

## Routes

- `/` - Home page with navigation to legal pages
- `/tos` - Terms of Service page
- `/security` - Privacy Policy & Security page

## Contact Information

The pages include comprehensive contact information:
- **General Support**: support@safepsy.com
- **Privacy Inquiries**: privacy@safepsy.com
- **Security Issues**: security@safepsy.com
- **Legal Matters**: legal@safepsy.com
- **Data Protection Officer**: dpo@safepsy.com

## Implementation Notes

- All pages are built with React and use React Router for navigation
- Styling uses Tailwind CSS for responsive design
- Components are modular and reusable
- Content is comprehensive and legally sound
- Pages are accessible and user-friendly
- Mobile-responsive design ensures accessibility across devices

## Future Enhancements

Potential future improvements could include:
- Multi-language support for international users
- Interactive consent management
- Real-time policy updates
- Integration with cookie consent management
- Accessibility improvements (ARIA labels, screen reader support)
- Print-friendly versions of the legal pages
