safepsy/
├─ README.md                       # Project overview, setup instructions
├─ CONTRIBUTING.md                 # Contribution guidelines
├─ SECURITY.md                     # Security + responsible disclosure
├─ LICENSE                         # License
├─ .editorconfig                   # Editor consistency
├─ .gitignore                      # Ignore rules
├─ .gitattributes                  # Git attributes
├─ .nvmrc                          # Node version
├─ .prettierrc                     # Code formatting
├─ .eslintrc.cjs                   # Linter config
├─ .dockerignore                   # Docker ignore
├─ .env.example                    # Env var template
├─ package.json
├─ pnpm-workspace.yaml             # Monorepo config (apps, contracts, libs)
│
├─ apps/
│  ├─ backend/                     # Express API (Web3 auth + DID integration)
│  │  ├─ package.json
│  │  ├─ Dockerfile
│  │  ├─ openapi.yaml              # API schema
│  │  └─ src/
│  │     ├─ server.ts              # Bootstraps Express
│  │     ├─ app.ts                 # Middleware + routes
│  │     ├─ config/
│  │     │  ├─ env.ts
│  │     │  ├─ database.ts         # Mongo (secondary storage/indexing)
│  │     │  ├─ redis.ts
│  │     │  ├─ web3.ts             # Web3 provider, signer
│  │     │  ├─ logger.ts
│  │     │  └─ security.ts
│  │     ├─ routes/
│  │     │  ├─ auth.routes.ts      # Wallet-based login, token issuance
│  │     │  ├─ did.routes.ts       # DID token minting, verification
│  │     │  ├─ storage.routes.ts   # Write/read chatbot data pointers
│  │     │  └─ chat.routes.ts      # Proxy to AI chatbot GPU service
│  │     ├─ controllers/
│  │     │  ├─ auth.controller.ts
│  │     │  ├─ did.controller.ts   # Mint DID, resolve identity
│  │     │  ├─ storage.controller.ts # Persist chatbot metadata on-chain
│  │     │  └─ chat.controller.ts
│  │     ├─ services/
│  │     │  ├─ web3-auth.service.ts  # EIP-4361 SIWE login
│  │     │  ├─ did.service.ts        # Interact with DIDRegistry contract
│  │     │  ├─ storage.service.ts    # Store/retrieve encrypted URIs in contract
│  │     │  └─ ai-gateway.service.ts # Connects to Scaleway AI chatbot
│  │     ├─ models/
│  │     │  ├─ UserIndex.ts        # Off-chain user index (optional)
│  │     │  └─ ChatMetadata.ts     # Off-chain metadata cache
│  │     ├─ middlewares/
│  │     │  ├─ wallet-auth.ts      # Verifies wallet signatures
│  │     │  ├─ did-verify.ts       # Ensures DID ownership
│  │     │  └─ error.middleware.ts
│  │     └─ tests/
│  │
│  ├─ frontend/                    # React/Next.js app
│  │  ├─ components/
│  │  │  ├─ WalletConnect/         # Web3Modal/RainbowKit integration
│  │  │  ├─ DIDProfile/            # Displays DID identity + metadata
│  │  │  └─ ChatWidget/            # Chatbot interface
│  │  └─ lib/
│  │     ├─ siwe.ts                # Sign-In With Ethereum helpers
│  │     ├─ did.ts                 # DID token utilities
│  │     └─ api.ts
│  │
│  └─ ai-chatbot/                  # GPU-hosted chatbot service
│     ├─ src/
│     │  ├─ inference/             # Model inference
│     │  ├─ rag/                   # Retrieval-Augmented Generation
│     │  ├─ routes/chat.routes.ts  # /chat completions
│     │  ├─ middleware/pii-redaction.ts # Redacts sensitive info
│     │  └─ prompts/system.*.txt   # System prompts (boundaries)
│     └─ openapi.yaml              # Chat API spec
│
├─ contracts/                      # Hardhat smart contracts
│  ├─ hardhat.config.ts
│  ├─ contracts/
│  │  ├─ DIDRegistry.sol           # ERC-721 DID token (identity anchor)
│  │  ├─ DIDStorage.sol            # Stores encrypted chatbot data references (URIs, hashes)
│  │  ├─ interfaces/
│  │  │  ├─ IERC721.sol
│  │  │  └─ IDID.sol               # Custom DID interface
│  │  └─ libraries/
│  │     └─ CryptoUtils.sol        # Hashing, signature verification helpers
│  ├─ scripts/
│  │  ├─ deploy-did.ts             # Deploy DID contracts
│  │  ├─ mint-did.ts               # Mint identity token
│  │  └─ store-data.ts             # Store chatbot data reference
│  ├─ deployments/
│  │  ├─ testnet/
│  │  └─ mainnet/
│  ├─ abi/
│  │  ├─ DIDRegistry.json
│  │  └─ DIDStorage.json
│  └─ test/
│     ├─ did-auth.spec.ts          # Tests for DID-based login
│     ├─ did-storage.spec.ts       # Tests for storing/retrieving data
│     └─ invariants.spec.ts
│
├─ packages/
│  ├─ shared-types/                # DTOs, contract ABIs, TypeChain types
│  └─ ui/                          # Shared design system
│
├─ infra/
│  ├─ terraform/scaleway-gpu/      # GPU provisioning
│  ├─ terraform/did-node/          # RPC providers, DID infra
│  ├─ k8s/                         # K8s manifests for all services
│  └─ helm-charts/                 # Helm for backend/frontend/chatbot
│
├─ ops/
│  ├─ runbooks/                    # Incident handling (GPU, RPC, DID)
│  ├─ monitoring/                  # Metrics dashboards
│  └─ k6/                          # Load test scripts (chat + DID mint)
│
├─ docs/
│  ├─ architecture/
│  │  ├─ did-flow-sequence.drawio  # Sequence diagram: login via DID
│  │  ├─ chat-data-flow.drawio     # Chatbot → storage → DID contract
│  │  └─ threat-model.md
│  ├─ rgpd/                        # GDPR + data sovereignty docs
│  ├─ legal/                       # ToS & privacy including AI + DID storage
│  └─ product/                     # Beta plan & roadmap
│
├─ scripts/
│  ├─ migrate.ts                   # DB migrations
│  ├─ backup-db.sh
│  ├─ restore-db.sh
│  └─ mint-did.ts                  # Quick DID mint helper
│
└─ .github/workflows/              # CI/CD pipelines
   ├─ ci.yml
   ├─ deploy-staging.yml
   ├─ deploy-prod.yml
   └─ security-scans.yml
