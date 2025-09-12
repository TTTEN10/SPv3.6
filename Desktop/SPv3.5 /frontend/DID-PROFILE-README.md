# DID Profile UI Component

A comprehensive React component for displaying Decentralized Identity (DID) tokens and their linked pointers, designed for the SafePsy mental health platform.

## Features

### 🎯 Core Functionality
- **DID Token Display**: Shows all DID tokens owned by a user address
- **Linked Pointers Extraction**: Automatically extracts and displays various types of linked pointers from DID documents
- **Real-time Data**: Fetches live data from the backend API
- **Interactive UI**: Expandable sections for detailed information

### 🔗 Linked Pointers Support
- **Services**: Service endpoints and their metadata
- **Verification Methods**: Public keys and verification credentials
- **Authentication**: Authentication methods and references
- **Assertion Methods**: Methods for making assertions
- **Key Agreement**: Key agreement methods
- **Capability Invocation**: Methods for invoking capabilities
- **Capability Delegation**: Methods for delegating capabilities

### 🎨 UI/UX Features
- **Modern Design**: Built with Tailwind CSS and shadcn/ui components
- **Responsive Layout**: Works on desktop and mobile devices
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Copy to Clipboard**: Easy copying of addresses and hashes
- **External Links**: Direct links to service endpoints
- **Confirmation Modals**: Safe revocation with confirmation

## Components

### DIDProfile.jsx
Main component that displays the DID profile interface.

**Props:**
- `userAddress` (string): Ethereum address of the user
- `authToken` (string): JWT authentication token
- `apiEndpoint` (string, optional): Backend API endpoint (default: 'http://localhost:3001')

**Usage:**
```jsx
import DIDProfile from './components/DIDProfile';

<DIDProfile 
  userAddress="0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
  authToken="your-jwt-token"
  apiEndpoint="http://localhost:3001"
/>
```

### useDIDData.js
Custom React hook for managing DID data and API interactions.

**Exports:**
- `useDIDData`: Hook for DID data management
- `DIDUtils`: Utility functions for DID operations

**Hook Methods:**
- `fetchDIDData()`: Fetch all DIDs for a user
- `resolveDID(didHash)`: Resolve a specific DID
- `updateDID(didHash, document)`: Update a DID document
- `revokeDID(didHash)`: Revoke a DID
- `mintDID(did, document)`: Create a new DID

**Utility Functions:**
- `formatTimestamp(timestamp)`: Format blockchain timestamps
- `formatAddress(address)`: Format Ethereum addresses for display
- `parseDIDDocument(documentString)`: Safely parse DID documents
- `copyToClipboard(text, type)`: Copy text to clipboard
- `extractLinkedPointers(document)`: Extract all linked pointers
- `validateDIDFormat(did)`: Validate DID string format
- `generateDID(identifier)`: Generate new DID strings

## API Integration

The component integrates with the following backend endpoints:

### GET /api/did/owner/:address
Fetches all DIDs owned by a specific address.

**Response:**
```json
{
  "success": true,
  "data": {
    "owner": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    "dids": [
      {
        "didHash": "0x...",
        "did": "did:safepsy:user-123",
        "owner": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
        "createdAt": "1640995200",
        "updatedAt": "1640995200",
        "isActive": true,
        "controllers": ["0x..."],
        "document": "{\"@context\":\"https://www.w3.org/ns/did/v1\",...}"
      }
    ],
    "count": 1
  }
}
```

### GET /api/did/resolve/:didHash
Resolves a specific DID by its hash.

### PUT /api/did/update/:didHash
Updates a DID document (requires authentication).

### DELETE /api/did/revoke/:didHash
Revokes a DID (requires authentication).

## Styling

The component uses a consistent design system:

### Color Scheme
- **Primary**: Blue tones for main actions
- **Secondary**: Gray tones for secondary information
- **Success**: Green for active/positive states
- **Destructive**: Red for dangerous actions
- **Muted**: Light gray for less important information

### Layout
- **Cards**: Each DID is displayed in a card with rounded corners
- **Sections**: Expandable sections for different types of information
- **Grid**: Responsive grid layout for metadata
- **Spacing**: Consistent spacing using Tailwind utilities

### Icons
Uses Lucide React icons for consistent visual language:
- `User`: Profile and identity
- `Shield`: Security and authentication
- `Key`: Cryptographic keys
- `Link`: Linked pointers and connections
- `ExternalLink`: External references
- `Copy`: Copy to clipboard actions
- `CheckCircle`: Success states
- `AlertCircle`: Warnings and errors

## Error Handling

The component includes comprehensive error handling:

1. **Network Errors**: Displays user-friendly messages for API failures
2. **Invalid Data**: Handles malformed DID documents gracefully
3. **Empty States**: Shows appropriate messages when no DIDs are found
4. **Loading States**: Provides visual feedback during data fetching
5. **Toast Notifications**: Uses react-hot-toast for user feedback

## Security Considerations

- **Authentication**: All API calls include JWT tokens
- **Input Validation**: Validates DID formats and document structure
- **Confirmation Dialogs**: Requires confirmation for destructive actions
- **Error Sanitization**: Prevents sensitive information leakage in error messages

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile**: iOS Safari, Chrome Mobile
- **Features**: Uses modern JavaScript features (ES6+)
- **Dependencies**: Requires React 18+ and modern browser APIs

## Development

### Prerequisites
- Node.js 16+
- React 18+
- Tailwind CSS 3+
- Lucide React icons

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm start
```

### Testing
```bash
# Run tests
npm test

# Run linting
npm run lint
```

## Future Enhancements

- **DID Creation**: UI for creating new DIDs
- **Document Editor**: Visual editor for DID documents
- **QR Codes**: Generate QR codes for DID sharing
- **Export Options**: Export DID data in various formats
- **Search/Filter**: Search and filter DIDs
- **Bulk Operations**: Bulk operations on multiple DIDs
- **Analytics**: Usage analytics and insights

## Contributing

1. Follow the existing code style and patterns
2. Add appropriate error handling
3. Include comprehensive comments
4. Test with various DID document formats
5. Ensure responsive design works on all devices

## License

MIT License - see LICENSE file for details.
