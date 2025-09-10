# SafePsy DID Backend API

This backend provides REST API endpoints for managing Decentralized Identities (DIDs) and their associated data storage using smart contracts.

## Features

- **SIWE Authentication**: Sign-In with Ethereum authentication flow
- **DID Management**: Create, resolve, update, and revoke DIDs
- **Data Storage**: Write, read, update, and delete data pointers
- **Access Control**: Grant and revoke access to stored data
- **Smart Contract Integration**: Direct interaction with DIDRegistry and DIDStorage contracts

## API Endpoints

### Authentication (`/api/auth`)

#### POST `/api/auth/challenge`
Generate SIWE challenge for authentication.

**Request Body:**
```json
{
  "address": "0x...",
  "domain": "safepsy.app",
  "uri": "https://safepsy.app"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "safepsy.app wants you to sign in with your Ethereum account:...",
    "nonce": "...",
    "domain": "safepsy.app",
    "uri": "https://safepsy.app",
    "chainId": "80002"
  }
}
```

#### POST `/api/auth/verify`
Verify SIWE signature and issue JWT token.

**Request Body:**
```json
{
  "message": "safepsy.app wants you to sign in with your Ethereum account:...",
  "signature": "0x..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt-token",
    "address": "0x...",
    "expiresIn": "24h"
  }
}
```

#### POST `/api/auth/refresh`
Refresh JWT token.

**Headers:** `Authorization: Bearer <token>`

#### GET `/api/auth/me`
Get current authenticated user info.

**Headers:** `Authorization: Bearer <token>`

### DID Management (`/api/did`)

#### POST `/api/did/mint`
Create a new DID.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "did": "did:safepsy:123",
  "document": "{\"@context\":\"https://www.w3.org/ns/did/v1\",\"id\":\"did:safepsy:123\"}"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "didHash": "0x...",
    "did": "did:safepsy:123",
    "transactionHash": "0x...",
    "blockNumber": 12345,
    "gasUsed": "123456"
  }
}
```

#### GET `/api/did/resolve/:didHash`
Resolve a DID by its hash.

**Response:**
```json
{
  "success": true,
  "data": {
    "didHash": "0x...",
    "did": "did:safepsy:123",
    "document": "{\"@context\":\"https://www.w3.org/ns/did/v1\"}",
    "owner": "0x...",
    "createdAt": "1234567890",
    "updatedAt": "1234567890",
    "isActive": true,
    "controllers": ["0x..."]
  }
}
```

#### GET `/api/did/resolve-by-string/:did`
Resolve a DID by its string (redirects to hash-based resolution).

#### PUT `/api/did/update/:didHash`
Update a DID document.

**Headers:** `Authorization: Bearer <token>`

#### DELETE `/api/did/revoke/:didHash`
Revoke a DID.

**Headers:** `Authorization: Bearer <token>`

#### GET `/api/did/owner/:address`
Get all DIDs owned by an address.

#### GET `/api/did/stats`
Get DID registry statistics.

### Data Storage (`/api/storage`)

#### POST `/api/storage/write`
Write data pointer for a DID.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "didHash": "0x...",
  "dataType": "profile",
  "dataHash": "0x...",
  "isEncrypted": true
}
```

#### GET `/api/storage/read/:didHash/:dataType`
Read data pointer for a DID.

**Response:**
```json
{
  "success": true,
  "data": {
    "didHash": "0x...",
    "dataType": "profile",
    "dataHash": "0x...",
    "timestamp": "1234567890",
    "isEncrypted": true,
    "authorizedAccessors": ["0x..."]
  }
}
```

#### PUT `/api/storage/update`
Update data pointer for a DID.

**Headers:** `Authorization: Bearer <token>`

#### DELETE `/api/storage/delete`
Delete data pointer for a DID.

**Headers:** `Authorization: Bearer <token>`

#### GET `/api/storage/types/:didHash`
Get all data types for a DID.

#### POST `/api/storage/grant-access`
Grant access to stored data.

**Headers:** `Authorization: Bearer <token>`

#### POST `/api/storage/revoke-access`
Revoke access to stored data.

**Headers:** `Authorization: Bearer <token>`

#### GET `/api/storage/check-access/:didHash/:accessor/:dataType`
Check if an address has access to stored data.

## Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3002
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Blockchain Configuration
NETWORK=polygonAmoy
CHAIN_ID=80002
RPC_URL=https://rpc-amoy.polygon.technology
PRIVATE_KEY=your-private-key-here

# Contract Addresses
DID_REGISTRY_ADDRESS=0x...
DID_STORAGE_ADDRESS=0x...

# SIWE Configuration
SIWE_DOMAIN=safepsy.app
SIWE_URI=https://safepsy.app
```

## Installation and Setup

1. Install dependencies:
```bash
npm install
```

2. Compile contracts:
```bash
npm run compile
```

3. Deploy contracts:
```bash
npm run deploy:did:amoy
```

4. Update contract addresses in `.env` file

5. Start the server:
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## Security Features

- **Rate Limiting**: 1000 requests per 15 minutes per IP
- **CORS Protection**: Configurable allowed origins
- **Helmet Security**: Security headers
- **Input Validation**: Request body validation
- **JWT Authentication**: Secure token-based authentication
- **SIWE Integration**: Ethereum-based authentication

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Health Check

The server provides a health check endpoint at `/health` that returns:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "safepsy-did-backend",
  "version": "1.0.0",
  "network": "polygonAmoy"
}
```
