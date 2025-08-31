# SafePsy v3.0 - Privacy-First Therapy Platform

A comprehensive Web3-enabled therapy platform built with React.js frontend and Node.js backend with Solidity smart contracts.

## 🏗️ Project Structure

```
SPv3/
├── frontend/                 # React.js Frontend Application
│   ├── public/              # Static assets
│   ├── src/                 # React components and logic
│   ├── package.json         # Frontend dependencies
│   └── README.md           # Frontend documentation
├── backend/                 # Node.js Backend API
│   ├── contracts/          # Solidity smart contracts
│   ├── src/                # Backend source code
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
└── README.md               # This file
```

## 🚀 Quick Start

### Frontend (React.js)
```bash
cd frontend
npm install
npm start
```
Frontend will run on: http://localhost:3000

### Backend (Node.js + Web3)
```bash
cd backend
npm install
npm run dev
```
Backend will run on: http://localhost:5000

## 🎨 Frontend Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Privacy-First**: User-controlled data sharing
- **Web3 Ready**: Wallet integration and blockchain features
- **Responsive**: Mobile-first design approach
- **Accessible**: WCAG compliant components

## 🔧 Backend Features

- **RESTful API**: Complete REST API with authentication
- **Web3 Integration**: Ethereum blockchain support
- **Smart Contracts**: Solidity contracts for therapy sessions
- **Database**: MongoDB with Mongoose ODM
- **Caching**: Redis for performance optimization
- **Security**: JWT, rate limiting, input validation

## 🌐 Web3 Integration

### Smart Contracts
- **SafePsyCore.sol**: Main therapy platform contract
- **User Management**: On-chain user profiles
- **Session Tracking**: Therapy session management
- **Privacy Controls**: User-controlled data sharing
- **Payment Processing**: Secure payment handling

### Blockchain Features
- **Multi-chain Support**: Ethereum, Polygon, testnets
- **Gas Optimization**: Efficient contract interactions
- **Transaction Monitoring**: Real-time blockchain data
- **Contract Verification**: Etherscan/Polygonscan support

## 🛠️ Technology Stack

### Frontend
- React.js 18
- CSS3 with Flexbox/Grid
- Titillium Web & Noto Sans fonts
- Web3.js for blockchain integration

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- Redis for caching
- Web3.js & Ethers.js
- Hardhat for smart contracts
- JWT authentication

### Blockchain
- Solidity 0.8.19
- OpenZeppelin contracts
- Ethereum & Polygon networks
- IPFS for decentralized storage

## 🔒 Privacy & Security

- **End-to-End Encryption**: All sensitive data encrypted
- **Zero-Knowledge**: Privacy-first architecture
- **User Control**: Complete data ownership
- **Anonymous Mode**: Optional anonymous sessions
- **GDPR Compliant**: Full data protection compliance

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Frontend
```bash
cd frontend
npm run build
```

### Backend
```bash
cd backend
npm run build
npm start
```

### Smart Contracts
```bash
cd backend
npm run build:contracts
npm run deploy:mainnet
```

## 📊 Monitoring

- **Health Checks**: `/health` endpoints
- **Performance**: Built-in metrics
- **Error Tracking**: Sentry integration
- **Logging**: Structured logging

## 🤝 Contributing

1. Fork the repository
2. Create feature branches for frontend/backend
3. Follow coding standards
4. Add tests
5. Submit pull requests

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- **Email**: support@safepsy.com
- **Documentation**: [docs.safepsy.com](https://docs.safepsy.com)
- **Issues**: GitHub Issues

---

**SafePsy v3.0.0** - Transforming Online Therapy with Privacy-First Innovation
