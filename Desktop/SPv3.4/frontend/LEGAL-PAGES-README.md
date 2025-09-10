# SafePsy Frontend - Legal Pages & UI Components

This document describes the frontend implementation for the SafePsy platform, including legal pages, UI components, and the integration with shadcn/ui and MCP server.

## Overview

SafePsy frontend is a modern React application built with comprehensive legal compliance, responsive design, and integration with the SafePsy ecosystem. The application emphasizes data privacy through advanced smart contract technology, complying with international standards including RGPD, ISO, APA, and EFPA.

## Architecture

### Core Technologies
- **React 18.2.0**: Modern React with hooks and functional components
- **Tailwind CSS 3.3.0**: Utility-first CSS framework
- **Shadcn/UI**: Modern component library with accessibility
- **React Router**: Client-side routing
- **Web3 Integration**: MetaMask and WalletConnect support

### Component Structure
- **Legal Pages**: Terms of Service and Privacy Policy
- **UI Components**: Reusable shadcn/ui components
- **Web3 Integration**: Wallet connection and DID management
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG 2.1 compliance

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

## Available Scripts

### Development
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Code linting
- `npm run lint:fix` - Fix linting issues

### Shadcn/UI Management
- `npx shadcn-ui@latest add [component]` - Add new component
- `npx shadcn-ui@latest init` - Initialize shadcn/ui
- `npx shadcn-ui@latest diff` - Check for updates

### MCP Server Integration
The frontend integrates with the MCP server for programmatic component management:
- Automatic component addition
- Component code retrieval
- Project initialization
- Component listing and management

## Installation and Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Shadcn/UI
```bash
npx shadcn-ui@latest init
```

### 3. Add Components
```bash
# Add button component
npx shadcn-ui@latest add button

# Add card component
npx shadcn-ui@latest add card

# Add input component
npx shadcn-ui@latest add input
```

### 4. Start Development Server
```bash
npm start
```

### 5. Build for Production
```bash
npm run build
```

## Implementation Notes

- All pages are built with React and use React Router for navigation
- Styling uses Tailwind CSS for responsive design
- Components are modular and reusable
- Content is comprehensive and legally sound
- Pages are accessible and user-friendly
- Mobile-responsive design ensures accessibility across devices
- Shadcn/UI integration provides modern, accessible components
- MCP server enables programmatic component management

## Future Enhancements

Potential future improvements could include:
- Multi-language support for international users
- Interactive consent management
- Real-time policy updates
- Integration with cookie consent management
- Accessibility improvements (ARIA labels, screen reader support)
- Print-friendly versions of the legal pages
- Progressive Web App (PWA) features
- Offline functionality
- Advanced Web3 wallet integrations
- DID management interface
- Real-time blockchain event display
- Advanced component library expansion
