# SafePsy Backend API

A comprehensive backend API for the SafePsy therapy platform with Web3 integration, built with Node.js, Express, and Solidity smart contracts.

## 🚀 Features

- **Web3 Integration**: Full Ethereum blockchain support with Web3.js and Ethers.js
- **Smart Contracts**: Solidity contracts for therapy sessions and privacy management
- **RESTful API**: Complete REST API with authentication and authorization
- **Database**: MongoDB with Mongoose ODM
- **Caching**: Redis for session management and performance optimization
- **Security**: JWT authentication, rate limiting, and input validation
- **Privacy-First**: Encrypted data storage and anonymous mode support
- **Scalable**: Microservices-ready architecture

## 📁 Project Structure

```
backend/
├── contracts/                 # Solidity smart contracts
│   └── SafePsyCore.sol       # Main therapy platform contract
├── src/
│   ├── config/               # Configuration files
│   │   ├── database.js       # MongoDB connection
│   │   ├── redis.js          # Redis connection
│   │   └── web3.js          # Web3 configuration
│   ├── routes/               # API routes
│   │   ├── auth.js           # Authentication routes
│   │   ├── users.js          # User management
│   │   ├── therapy.js       # Therapy session routes
│   │   ├── blockchain.js     # Web3 integration routes
│   │   └── waitlist.js      # Waitlist management
│   ├── models/               # Database models
│   ├── middleware/           # Custom middleware
│   ├── utils/                # Utility functions
│   └── server.js             # Main server file
├── scripts/                  # Deployment scripts
├── test/                     # Test files
├── hardhat.config.js         # Hardhat configuration
├── package.json              # Dependencies
└── env.example              # Environment variables template
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- MongoDB
- Redis
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment configuration**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Generate secure secrets (recommended)
   node scripts/generate-secrets.js --generate-file
   
   # Or manually edit .env with your configuration
   # Edit .env with your configuration
   ```

4. **Start services**
   ```bash
   # Start MongoDB (if not running)
   mongod
   
   # Start Redis (if not running)
   redis-server
   
   # Start the backend
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

Copy `env.example` to `.env` and configure:

```bash
# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/safepsy

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-super-secret-jwt-key

# Ethereum
ETHEREUM_NETWORK_URL=http://localhost:8545
PRIVATE_KEY=your-private-key
```

### Smart Contract Deployment

1. **Compile contracts**
   ```bash
   npm run build:contracts
   ```

2. **Deploy to testnet**
   ```bash
   npm run deploy:testnet
   ```

3. **Deploy to mainnet**
   ```bash
   npm run deploy:contracts
   ```

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify` - Verify JWT token

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/therapists` - Get verified therapists

### Therapy Sessions
- `POST /api/therapy/sessions` - Create therapy session
- `GET /api/therapy/sessions` - Get user sessions
- `PUT /api/therapy/sessions/:id` - Update session
- `DELETE /api/therapy/sessions/:id` - Cancel session

### Blockchain Integration
- `GET /api/blockchain/status` - Get blockchain status
- `GET /api/blockchain/balance/:address` - Get wallet balance
- `POST /api/blockchain/estimate-gas` - Estimate gas costs
- `POST /api/blockchain/contract/call` - Call smart contract methods
- `GET /api/blockchain/transaction/:txHash` - Get transaction details

### Waitlist
- `POST /api/waitlist/join` - Join waitlist
- `GET /api/waitlist/status` - Check waitlist status

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevent API abuse
- **Input Validation**: Sanitize all inputs
- **CORS Protection**: Configured for frontend integration
- **Helmet**: Security headers
- **Encryption**: Sensitive data encryption
- **Privacy Controls**: User-controlled data sharing

### 🔐 Security Best Practices

#### Environment Variables
- **Never commit `.env` files** to version control
- Use the provided `env.example` as a template
- Generate secure secrets using the included script
- Rotate secrets regularly in production

#### Secret Management
```bash
# Generate secure secrets
node scripts/generate-secrets.js

# Generate only JWT secrets
node scripts/generate-secrets.js --jwt-only

# Generate only blockchain keys
node scripts/generate-secrets.js --private-key

# Generate a complete .env file
node scripts/generate-secrets.js --generate-file
```

#### Security Checklist
- [ ] All secrets are in environment variables
- [ ] No hardcoded credentials in code
- [ ] Input validation implemented
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Secure headers configured
- [ ] Error handling without information disclosure
- [ ] Logging configured
- [ ] Dependencies updated

For detailed security information, see [SECURITY.md](../SECURITY.md).

## 🌐 Web3 Integration

### Smart Contracts

The platform uses Solidity smart contracts for:

- **User Registration**: On-chain user profiles
- **Session Management**: Therapy session tracking
- **Privacy Controls**: User-controlled data sharing
- **Payment Processing**: Secure payment handling

### Blockchain Features

- **Multi-chain Support**: Ethereum, Polygon, and testnets
- **Gas Optimization**: Efficient contract interactions
- **Transaction Monitoring**: Real-time transaction tracking
- **Contract Verification**: Etherscan/Polygonscan verification

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- --grep "auth"

# Run with coverage
npm test -- --coverage
```

## 📊 Monitoring

- **Health Check**: `GET /health`
- **Metrics**: Built-in performance monitoring
- **Logging**: Structured logging with different levels
- **Error Tracking**: Sentry integration

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

### Docker
```bash
docker build -t safepsy-backend .
docker run -p 5000:5000 safepsy-backend
```

## 📈 Performance

- **Caching**: Redis for session and data caching
- **Compression**: Response compression
- **Database Indexing**: Optimized MongoDB queries
- **Rate Limiting**: Prevent abuse
- **Connection Pooling**: Efficient database connections

## 🔧 Development

### Code Style
- ESLint for code linting
- Prettier for code formatting
- Husky for pre-commit hooks

### Git Workflow
1. Create feature branch
2. Make changes
3. Write tests
4. Submit pull request

## 📚 Documentation

- **API Docs**: Swagger/OpenAPI documentation
- **Contract Docs**: NatSpec documentation for smart contracts
- **Architecture**: System architecture documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@safepsy.com
- Documentation: [docs.safepsy.com](https://docs.safepsy.com)
- Issues: GitHub Issues

---

**SafePsy Backend v3.0.0** - Privacy-First Therapy Platform
