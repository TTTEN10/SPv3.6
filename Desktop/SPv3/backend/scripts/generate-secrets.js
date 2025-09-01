#!/usr/bin/env node

/**
 * SafePsy Secret Generator
 * 
 * This script generates secure secrets for the SafePsy project.
 * Run this script to generate new secrets for your environment.
 * 
 * Usage:
 *   node scripts/generate-secrets.js
 *   node scripts/generate-secrets.js --jwt-only
 *   node scripts/generate-secrets.js --private-key
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// ANSI color codes for output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function generateRandomString(length = 64) {
  return crypto.randomBytes(length).toString('hex');
}

function generateJWTSecret() {
  return generateRandomString(32);
}

function generatePrivateKey() {
  // Generate a random private key (this is for development only)
  // In production, use proper key management
  return '0x' + generateRandomString(32);
}

function generateWalletAddress() {
  // This is a placeholder - in real usage, derive from private key
  return '0x' + generateRandomString(20);
}

function generateMongoDBPassword() {
  return generateRandomString(16);
}

function generateRedisPassword() {
  return generateRandomString(16);
}

function generateEmailPassword() {
  return generateRandomString(12);
}

function generateIPFSSecret() {
  return generateRandomString(32);
}

function generateSentryDSN() {
  // This is a placeholder - replace with actual Sentry DSN
  return `https://${generateRandomString(32)}@o${Math.floor(Math.random() * 999999)}.ingest.sentry.io/${Math.floor(Math.random() * 999999)}`;
}

function generateNewRelicKey() {
  return generateRandomString(32);
}

function displaySecrets() {
  log('\n🔐 SafePsy Secret Generator', 'bright');
  log('=====================================\n', 'cyan');
  
  log('⚠️  IMPORTANT SECURITY NOTES:', 'yellow');
  log('• Never commit these secrets to version control', 'red');
  log('• Use different secrets for each environment', 'red');
  log('• Rotate secrets regularly in production', 'red');
  log('• Store secrets securely (use a secrets manager in production)', 'red');
  log('• This script generates development secrets only\n', 'red');
  
  log('🔑 JWT Secrets:', 'green');
  log(`JWT_SECRET=${generateJWTSecret()}`, 'cyan');
  log(`JWT_REFRESH_SECRET=${generateJWTSecret()}`, 'cyan');
  
  log('\n💰 Blockchain Secrets:', 'green');
  log(`PRIVATE_KEY=${generatePrivateKey()}`, 'cyan');
  log(`WALLET_ADDRESS=${generateWalletAddress()}`, 'cyan');
  
  log('\n🗄️  Database Passwords:', 'green');
  log(`MONGODB_PASSWORD=${generateMongoDBPassword()}`, 'cyan');
  log(`REDIS_PASSWORD=${generateRedisPassword()}`, 'cyan');
  
  log('\n📧 Email Configuration:', 'green');
  log(`SMTP_PASS=${generateEmailPassword()}`, 'cyan');
  
  log('\n🌐 IPFS Configuration:', 'green');
  log(`IPFS_PROJECT_SECRET=${generateIPFSSecret()}`, 'cyan');
  
  log('\n📊 Monitoring:', 'green');
  log(`SENTRY_DSN=${generateSentryDSN()}`, 'cyan');
  log(`NEW_RELIC_LICENSE_KEY=${generateNewRelicKey()}`, 'cyan');
  
  log('\n🔧 API Keys (replace with actual keys):', 'green');
  log('ETHERSCAN_API_KEY=your-actual-etherscan-key', 'yellow');
  log('POLYGONSCAN_API_KEY=your-actual-polygonscan-key', 'yellow');
  log('COINMARKETCAP_API_KEY=your-actual-coinmarketcap-key', 'yellow');
  log('IPFS_PROJECT_ID=your-actual-ipfs-project-id', 'yellow');
  
  log('\n📝 Next Steps:', 'green');
  log('1. Copy these secrets to your .env file', 'cyan');
  log('2. Replace placeholder API keys with actual keys', 'cyan');
  log('3. Test your configuration', 'cyan');
  log('4. Never share or commit these secrets\n', 'cyan');
}

function generateEnvFile() {
  const envContent = `# =============================================================================
# SafePsy v3.0 Environment Configuration (GENERATED)
# =============================================================================
# Generated on: ${new Date().toISOString()}
# WARNING: This file contains secrets - NEVER commit to version control!

# =============================================================================
# SERVER CONFIGURATION
# =============================================================================
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# =============================================================================
# DATABASE CONFIGURATION
# =============================================================================
MONGODB_URI=mongodb://localhost:27017/safepsy
MONGODB_URI_PROD=mongodb+srv://username:${generateMongoDBPassword()}@cluster.mongodb.net/safepsy

# =============================================================================
# REDIS CONFIGURATION
# =============================================================================
REDIS_URL=redis://localhost:6379
REDIS_URL_PROD=redis://username:${generateRedisPassword()}@redis-server:6379

# =============================================================================
# JWT CONFIGURATION
# =============================================================================
JWT_SECRET=${generateJWTSecret()}
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=${generateJWTSecret()}
JWT_REFRESH_EXPIRES_IN=30d

# =============================================================================
# ETHEREUM NETWORK CONFIGURATION
# =============================================================================
ETHEREUM_NETWORK_URL=http://localhost:8545
SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
MAINNET_URL=https://mainnet.infura.io/v3/YOUR_INFURA_PROJECT_ID
POLYGON_URL=https://polygon-rpc.com
POLYGON_MUMBAI_URL=https://rpc-mumbai.maticvigil.com

# =============================================================================
# WALLET CONFIGURATION
# =============================================================================
PRIVATE_KEY=${generatePrivateKey()}
WALLET_ADDRESS=${generateWalletAddress()}

# =============================================================================
# API KEYS (REPLACE WITH ACTUAL KEYS)
# =============================================================================
ETHERSCAN_API_KEY=your-etherscan-api-key
POLYGONSCAN_API_KEY=your-polygonscan-api-key
COINMARKETCAP_API_KEY=your-coinmarketcap-api-key

# =============================================================================
# EMAIL CONFIGURATION
# =============================================================================
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=${generateEmailPassword()}

# =============================================================================
# IPFS CONFIGURATION
# =============================================================================
IPFS_PROJECT_ID=your-ipfs-project-id
IPFS_PROJECT_SECRET=${generateIPFSSecret()}

# =============================================================================
# SECURITY CONFIGURATION
# =============================================================================
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# =============================================================================
# LOGGING CONFIGURATION
# =============================================================================
LOG_LEVEL=info
LOG_FILE=logs/app.log

# =============================================================================
# MONITORING CONFIGURATION
# =============================================================================
SENTRY_DSN=${generateSentryDSN()}
NEW_RELIC_LICENSE_KEY=${generateNewRelicKey()}

# =============================================================================
# FEATURE FLAGS
# =============================================================================
ENABLE_WEB3=true
ENABLE_EMAIL_NOTIFICATIONS=true
ENABLE_ANALYTICS=false
ENABLE_ANONYMOUS_MODE=true

# =============================================================================
# DEVELOPMENT TOOLS
# =============================================================================
REPORT_GAS=true
`;

  const envPath = path.join(__dirname, '..', '.env.generated');
  fs.writeFileSync(envPath, envContent);
  
  log(`\n✅ Generated .env file: ${envPath}`, 'green');
  log('⚠️  Review and customize the generated file before using', 'yellow');
  log('⚠️  Never commit this file to version control\n', 'red');
}

// Parse command line arguments
const args = process.argv.slice(2);
const jwtOnly = args.includes('--jwt-only');
const privateKey = args.includes('--private-key');
const generateFile = args.includes('--generate-file');

if (jwtOnly) {
  log('\n🔐 JWT Secrets Only:', 'bright');
  log(`JWT_SECRET=${generateJWTSecret()}`, 'green');
  log(`JWT_REFRESH_SECRET=${generateJWTSecret()}`, 'green');
} else if (privateKey) {
  log('\n💰 Private Key Only:', 'bright');
  log(`PRIVATE_KEY=${generatePrivateKey()}`, 'green');
  log(`WALLET_ADDRESS=${generateWalletAddress()}`, 'green');
} else if (generateFile) {
  generateEnvFile();
} else {
  displaySecrets();
  
  log('💡 Additional options:', 'bright');
  log('  --jwt-only        Generate only JWT secrets', 'cyan');
  log('  --private-key     Generate only blockchain keys', 'cyan');
  log('  --generate-file   Generate a .env.generated file', 'cyan');
}
