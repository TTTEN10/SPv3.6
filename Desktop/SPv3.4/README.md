# SafePsy - Decentralized Identity Platform

## 🚀 Project Overview

SafePsy is a comprehensive decentralized identity platform built for secure therapy and mental health services. This platform includes advanced DID (Decentralized Identity) contracts, Polygon Amoy testnet integration, and enhanced security features.

## 📁 Project Structure

```
SafePsy/
├── ai-chatbot/          # AI-powered chatbot service
├── backend/             # Node.js/TypeScript backend API
├── frontend/            # React frontend application
│   ├── src/components/  # React components
│   │   ├── TermsOfService.jsx  # Legal terms page
│   │   ├── PrivacyPolicy.jsx   # Privacy & security page
│   │   ├── Footer.jsx          # Reusable footer
│   │   └── ui/                 # UI components
│   └── LEGAL-PAGES-README.md   # Legal pages documentation
├── nginx/               # Nginx configuration
├── scripts/             # Deployment and utility scripts
├── shared-logger/       # Shared logging utilities
└── docker-compose.yml  # Docker orchestration
```

## 🔧 Key Features

### DID Contracts
- **DIDRegistry.sol** - Core DID management contract
- **DIDStorage.sol** - Encrypted data storage contract
- **Comprehensive Testing** - Full test suite with coverage
- **Polygon Amoy Support** - Primary and fallback RPC endpoints

### Backend Services
- **RESTful API** - Express.js with TypeScript
- **Web3 Integration** - Ethereum and Polygon support
- **Security Headers** - Comprehensive security implementation
- **Database Integration** - MongoDB with Redis caching

### Frontend Application
- **React Components** - Modern UI with responsive design
- **Web3 Wallet Integration** - MetaMask and WalletConnect support
- **DID Management** - User-friendly DID creation and management
- **Legal Pages** - Comprehensive Terms of Service and Privacy Policy

### AI Chatbot
- **Intelligent Responses** - AI-powered therapy assistance
- **Privacy-First** - Encrypted conversations
- **Integration Ready** - RESTful API endpoints

## 🌐 Network Support

### Testnets
- **Polygon Amoy** - Primary testnet (Chain ID: 80002)
- **Sepolia** - Ethereum testnet
- **Mumbai** - Legacy Polygon testnet

### Mainnets
- **Polygon** - Production deployment
- **Ethereum** - Mainnet support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/TTTEN10/SPv3.2.git
   cd SafePsy
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend
   cd ../frontend && npm install
   
   # AI Chatbot
   cd ../ai-chatbot && npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment templates
   cp backend/env.example backend/.env
   cp ai-chatbot/env.example ai-chatbot/.env
   
   # Update with your configuration
   # - Database URLs
   # - API keys
   # - Private keys (for blockchain)
   ```

4. **Docker Deployment**
   ```bash
   docker-compose up -d
   ```

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server
npm run test         # Run tests
npm run build        # Build for production
```

### Frontend Development
```bash
cd frontend
npm start            # Start development server
npm run build        # Build for production
```

**Available Routes:**
- `/` - Home page with navigation
- `/tos` - Terms of Service
- `/security` - Privacy Policy & Security

### Contract Development
```bash
cd backend
npm run compile:did  # Compile DID contracts
npm run test:did     # Test DID contracts
npm run deploy:did:amoy  # Deploy to Polygon Amoy
```

## 📋 Available Scripts

### DID Contracts
- `npm run deploy:did:amoy` - Deploy to Polygon Amoy
- `npm run deploy:did:amoy:fallback` - Deploy with fallback RPC
- `npm run check:amoy:health` - Check network health
- `npm run verify:amoy` - Verify contracts on Polygonscan

### Backend
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run test` - Run tests
- `npm run lint` - Code linting

### Frontend
- `npm start` - Development server
- `npm run build` - Production build
- `npm test` - Run tests

## 🔒 Security Features

- **Comprehensive Security Headers** - CSP, HSTS, X-Frame-Options
- **Rate Limiting** - API protection
- **Input Validation** - Request sanitization
- **Encrypted Storage** - DID data encryption
- **Access Control** - Role-based permissions
- **Privacy Compliance** - RGPD, ISO, APA, EFPA standards
- **Legal Framework** - Terms of Service and Privacy Policy

## 📊 Monitoring & Analytics

- **Health Checks** - Network and service monitoring
- **Error Tracking** - Comprehensive logging
- **Performance Metrics** - Gas usage and response times
- **Security Monitoring** - Threat detection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📋 Legal & Privacy

- **Terms of Service** - [www.safepsy.com/tos](/tos) - Comprehensive legal terms
- **Privacy Policy** - [www.safepsy.com/security](/security) - Data protection and security
- **Compliance** - RGPD, ISO, APA, EFPA standards
- **Smart Contract Security** - Advanced cryptographic protection

## 🆘 Support

- **Documentation** - Check the docs/ directory
- **Issues** - Report bugs via GitHub Issues
- **Discussions** - Join GitHub Discussions
- **Security** - Report security issues privately
- **Legal Inquiries** - legal@safepsy.com
- **Privacy Questions** - privacy@safepsy.com

## 🔗 Links

- **Repository** - https://github.com/TTTEN10/SPv3.2
- **Documentation** - https://github.com/TTTEN10/SPv3.2/docs
- **Issues** - https://github.com/TTTEN10/SPv3.2/issues

---

**SafePsy** - Secure, Decentralized, Privacy-First Therapy Platform 🧠🔒