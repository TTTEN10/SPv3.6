# DID Event Indexing Service

This service provides real-time indexing and mirroring of DID (Decentralized Identity) events from the blockchain to a MongoDB database.

## Features

- **Real-time Event Listening**: Listens to DID Registry and DID Storage contract events
- **Historical Event Processing**: Processes past events for complete data synchronization
- **DID Pointer Mirroring**: Maintains a mirrored state of all DIDs in MongoDB
- **RESTful API**: Provides APIs to query events and DID pointers
- **Cron-based Sync**: Periodic synchronization to catch any missed events
- **TypeChain Integration**: Uses generated TypeScript types for type safety

## Architecture

### Components

1. **DIDEventIndexer**: Core service that handles event processing
2. **EventIndexingService**: Wrapper service for initialization and management
3. **DIDModels**: MongoDB models for events and DID pointers
4. **API Routes**: REST endpoints for querying indexed data

### Data Flow

```
Blockchain Events → Event Indexer → MongoDB → API Endpoints
```

## Setup

### 1. Install Dependencies

```bash
npm install ethers node-cron mongoose
```

### 2. Environment Configuration

Copy `did-indexing.env.example` to `.env` and configure:

```bash
cp did-indexing.env.example .env
```

Key configuration options:

- `RPC_URL`: Blockchain RPC endpoint
- `DID_REGISTRY_ADDRESS`: Deployed DID Registry contract address
- `DID_STORAGE_ADDRESS`: Deployed DID Storage contract address
- `MONGODB_URI`: MongoDB connection string
- `AUTO_START_INDEXING`: Whether to start indexing automatically

### 3. Start the Service

```bash
npm start
```

The service will:
1. Initialize MongoDB connection
2. Set up event listeners
3. Process historical events
4. Start real-time event monitoring

## API Endpoints

### Event Indexing Management

- `GET /api/did/health` - Check indexing service health
- `POST /api/did/start` - Start event indexing
- `POST /api/did/stop` - Stop event indexing

### Event Queries

- `GET /api/did/events` - Get DID events with filtering
- `GET /api/did/did/:didHash/events` - Get events for specific DID

### DID Pointer Queries

- `GET /api/did/pointers` - Get DID pointers (mirrored state)
- `GET /api/did/pointers/:didHash` - Get specific DID pointer
- `GET /api/did/owner/:owner` - Get DIDs by owner

### Statistics

- `GET /api/did/stats` - Get indexing statistics

## Event Types

The service indexes the following event types:

### DID Registry Events
- `DIDCreated`: New DID created
- `DIDUpdated`: DID document updated
- `DIDRevoked`: DID revoked
- `DIDTransferred`: DID ownership transferred
- `ControllerAdded`: Controller added to DID
- `ControllerRemoved`: Controller removed from DID

### DID Storage Events
- `DataStored`: Data stored for DID
- `DataUpdated`: Data updated for DID
- `DataDeleted`: Data deleted for DID
- `AccessGranted`: Access granted to data
- `AccessRevoked`: Access revoked from data

## DID Pointer Mirroring

The service maintains a mirrored state of all DIDs in the `DIDPointer` collection, which includes:

- DID metadata (hash, string, owner, document)
- Controller list
- Data type mappings
- Access control mappings
- Timestamps and activity status

This allows for fast queries without needing to reconstruct state from events.

## Monitoring

### Health Check

```bash
curl http://localhost:3001/api/did/health
```

### Statistics

```bash
curl http://localhost:3001/api/did/stats
```

## Error Handling

The service includes comprehensive error handling:

- Connection failures are retried with exponential backoff
- Event processing errors are logged but don't stop the service
- Database connection issues are handled gracefully
- Missing contract addresses are handled with warnings

## Performance Considerations

- Events are processed in batches for efficiency
- Database indexes are optimized for common query patterns
- Historical processing is limited to prevent overwhelming the RPC
- Cron jobs run every 5 minutes by default

## Troubleshooting

### Common Issues

1. **RPC Connection Errors**: Check RPC_URL configuration
2. **Contract Not Found**: Verify contract addresses are set
3. **MongoDB Connection**: Ensure MongoDB is running and accessible
4. **Missing Events**: Check if indexing is running and catch up manually

### Logs

The service provides detailed logging for:
- Event processing
- Database operations
- Error conditions
- Performance metrics

## Development

### Adding New Event Types

1. Add event handler in `DIDEventIndexer.js`
2. Update `DIDModels.js` schema if needed
3. Add API endpoints in `did.js` routes
4. Update TypeScript types in shared-types package

### Testing

```bash
npm test
```

## Production Deployment

1. Set `AUTO_START_INDEXING=true` in production
2. Configure proper RPC endpoints
3. Set up MongoDB replica set for high availability
4. Monitor service health and performance
5. Set up alerts for indexing failures
