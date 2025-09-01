# Security Implementation Guide

## Overview

This document outlines the comprehensive security measures implemented in the SafePsy backend API to protect against common web vulnerabilities and ensure data privacy.

## Security Headers Implementation

### 1. Helmet.js Configuration

We use Helmet.js to set various HTTP headers that help protect the application from well-known web vulnerabilities.

#### Content Security Policy (CSP)
- **Mode**: Report-only in development, enforced in production
- **Directives**:
  - `defaultSrc`: Restricts resources to same origin
  - `scriptSrc`: Allows scripts from self, inline, eval, and trusted CDNs
  - `styleSrc`: Allows styles from self, inline, and Google Fonts
  - `fontSrc`: Allows fonts from self and Google Fonts
  - `imgSrc`: Allows images from self, data URIs, and HTTPS sources
  - `connectSrc`: Allows connections to self and blockchain APIs
  - `frameSrc`: Blocks all frames (clickjacking protection)
  - `objectSrc`: Blocks all objects (plugin protection)

#### HTTP Strict Transport Security (HSTS)
- **Max Age**: 1 year (31536000 seconds)
- **Include Subdomains**: Yes
- **Preload**: Enabled in production

#### Referrer Policy
- **Policy**: `strict-origin-when-cross-origin`
- Prevents leaking referrer information to external sites

#### Cross-Origin Policies
- **Cross-Origin Embedder Policy**: Disabled (for Web3 compatibility)
- **Cross-Origin Opener Policy**: `same-origin-allow-popups`
- **Cross-Origin Resource Policy**: `cross-origin`

### 2. CORS Configuration

- **Origin**: Configurable via `FRONTEND_URL` environment variable
- **Credentials**: Enabled for authenticated requests
- **Methods**: GET, POST, PUT, DELETE, OPTIONS, PATCH
- **Headers**: Content-Type, Authorization, X-Requested-With, X-API-Key, X-Client-Version
- **Max Age**: 24 hours for preflight requests

### 3. Rate Limiting

- **Window**: 15 minutes
- **Limit**: 100 requests per window (production), 1000 (development)
- **Headers**: Standard rate limit headers included
- **Scope**: Applied to all `/api/` routes

### 4. Additional Security Headers

- **X-Content-Type-Options**: `nosniff` - Prevents MIME type sniffing
- **X-Frame-Options**: `DENY` - Prevents clickjacking
- **X-XSS-Protection**: `1; mode=block` - XSS protection
- **Permissions-Policy**: Restricts browser features (camera, microphone, etc.)

## Security Monitoring

### 1. CSP Violation Reporting

- **Endpoint**: `/api/security/csp-report`
- **Logging**: All violations logged with detailed information
- **Production**: Can be integrated with external logging services

### 2. Suspicious Request Detection

Monitors for:
- Directory traversal attempts (`../`)
- XSS attempts (`<script`)
- SQL injection attempts (`UNION SELECT`)
- Code injection attempts (`eval(`)
- Cookie theft attempts (`document.cookie`)

### 3. User Agent Monitoring

Flags suspicious user agents:
- Bot/crawler identifiers
- Scanner tools
- Unusually short user agents

### 4. Rate Limit Monitoring

Tracks when rate limits are exceeded and logs:
- IP address
- Request URL
- User agent
- Timestamp

### 5. Authentication Monitoring

Monitors authentication attempts:
- Failed login attempts
- Missing authentication tokens
- Suspicious authentication patterns

## Environment-Specific Configuration

### Development Environment
- CSP in report-only mode
- HSTS preload disabled
- Higher rate limits
- Detailed logging

### Production Environment
- CSP enforced
- HSTS preload enabled
- Stricter rate limits
- External logging integration ready

## Environment Variables

```bash
# Security Configuration
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
CSP_REPORT_URI=https://your-logging-service.com/csp-report

# Optional: External logging service
LOGGING_SERVICE_URL=https://your-logging-service.com
SECURITY_ALERT_WEBHOOK=https://your-slack-webhook.com
```

## Security Best Practices

### 1. Regular Updates
- Keep all dependencies updated
- Monitor security advisories
- Regular security audits

### 2. Monitoring
- Monitor CSP violation reports
- Track suspicious request patterns
- Review rate limit violations

### 3. Testing
- Regular penetration testing
- Security header validation
- CSP policy testing

### 4. Incident Response
- Document security incidents
- Implement alerting for critical events
- Have a response plan ready

## Security Testing

### Manual Testing
```bash
# Test CSP headers
curl -I http://localhost:5000/api/health

# Test HSTS headers (HTTPS only)
curl -I https://your-domain.com/api/health

# Test rate limiting
for i in {1..110}; do curl http://localhost:5000/api/health; done
```

### Automated Testing
```bash
# Run security tests
npm test

# Check for vulnerabilities
npm audit
```

## Compliance

This security implementation helps meet requirements for:
- OWASP Top 10
- GDPR (data protection)
- HIPAA (healthcare data)
- SOC 2 (security controls)

## Incident Response

### Security Event Types
1. **CSP Violations**: Content Security Policy violations
2. **Suspicious Requests**: Potential attack attempts
3. **Rate Limit Exceeded**: Potential DoS attempts
4. **Authentication Failures**: Potential credential attacks

### Response Actions
1. **Immediate**: Log and alert
2. **Short-term**: Analyze patterns
3. **Long-term**: Update security policies

## Contact

For security issues or questions:
- Create a security issue in the repository
- Contact the security team directly
- Follow responsible disclosure practices
