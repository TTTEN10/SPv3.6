const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const connectDB = require('./config/database');
const connectRedis = require('./config/redis');
const { initializeWeb3 } = require('./config/web3');
const securityConfig = require('./config/security');
const securityMonitoring = require('./middleware/securityMonitoring');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const therapyRoutes = require('./routes/therapy');
const blockchainRoutes = require('./routes/blockchain');
const waitlistRoutes = require('./routes/waitlist');

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware with enhanced configuration
app.use(helmet(securityConfig.helmet));

// CORS configuration
app.use(cors(securityConfig.cors));

// Additional security headers middleware
app.use((req, res, next) => {
  // Set additional security headers
  Object.entries(securityConfig.additionalHeaders).forEach(([header, value]) => {
    res.setHeader(header, value);
  });
  next();
});

// Security monitoring middleware
app.use(securityMonitoring.suspiciousRequestMonitor);
app.use(securityMonitoring.rateLimitMonitor);
app.use(securityMonitoring.authMonitor);

// Rate limiting
const limiter = rateLimit(securityConfig.rateLimit);
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression and logging
app.use(compression());
app.use(morgan('combined'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '3.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Security routes
app.post('/api/security/csp-report', (req, res) => {
  securityMonitoring.logCSPViolation(req, res);
  res.status(204).send();
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/therapy', therapyRoutes);
app.use('/api/blockchain', blockchainRoutes);
app.use('/api/waitlist', waitlistRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Initialize services and start server
async function startServer() {
  try {
    // Connect to database
    await connectDB();
    console.log('✅ Database connected');

    // Connect to Redis
    await connectRedis();
    console.log('✅ Redis connected');

    // Initialize Web3
    await initializeWeb3();
    console.log('✅ Web3 initialized');

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
