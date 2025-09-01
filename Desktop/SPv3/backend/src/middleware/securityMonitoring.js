const securityMonitoring = {
  // Log CSP violations
  logCSPViolation: (req, res) => {
    const violation = {
      timestamp: new Date().toISOString(),
      userAgent: req.get('User-Agent'),
      ip: req.ip,
      forwardedFor: req.get('X-Forwarded-For'),
      realIp: req.get('X-Real-IP'),
      violation: req.body,
      environment: process.env.NODE_ENV || 'development'
    };

    // Log to console in development, could be sent to logging service in production
    console.warn('🚨 CSP Violation Detected:', JSON.stringify(violation, null, 2));
    
    // In production, you might want to:
    // - Send to a logging service (e.g., Sentry, LogRocket)
    // - Store in database for analysis
    // - Send alerts to security team
    if (process.env.NODE_ENV === 'production') {
      // TODO: Implement production logging
      // Example: sendToLoggingService(violation);
    }
  },

  // Log security events
  logSecurityEvent: (eventType, details) => {
    const event = {
      timestamp: new Date().toISOString(),
      eventType,
      details,
      environment: process.env.NODE_ENV || 'development'
    };

    console.log(`🔒 Security Event [${eventType}]:`, JSON.stringify(event, null, 2));
    
    if (process.env.NODE_ENV === 'production') {
      // TODO: Implement production logging
      // Example: sendToLoggingService(event);
    }
  },

  // Monitor for suspicious requests
  suspiciousRequestMonitor: (req, res, next) => {
    const suspiciousPatterns = [
      /\.\.\//, // Directory traversal
      /<script/i, // XSS attempts
      /union\s+select/i, // SQL injection
      /eval\s*\(/i, // Code injection
      /document\.cookie/i, // Cookie theft attempts
    ];

    const userAgent = req.get('User-Agent') || '';
    const url = req.url;
    const method = req.method;
    const ip = req.ip;

    // Check for suspicious patterns
    const isSuspicious = suspiciousPatterns.some(pattern => 
      pattern.test(userAgent) || pattern.test(url) || pattern.test(JSON.stringify(req.body))
    );

    if (isSuspicious) {
      securityMonitoring.logSecurityEvent('SUSPICIOUS_REQUEST', {
        ip,
        userAgent,
        url,
        method,
        body: req.body,
        headers: req.headers
      });
    }

    // Check for unusual request patterns
    const userAgentSuspicious = userAgent.includes('bot') || 
                               userAgent.includes('crawler') || 
                               userAgent.includes('scanner') ||
                               userAgent.length < 10;

    if (userAgentSuspicious) {
      securityMonitoring.logSecurityEvent('SUSPICIOUS_USER_AGENT', {
        ip,
        userAgent,
        url,
        method
      });
    }

    next();
  },

  // Rate limit monitoring
  rateLimitMonitor: (req, res, next) => {
    const ip = req.ip;
    const url = req.url;
    
    // Track rate limit hits
    if (res.getHeader('X-RateLimit-Remaining') === '0') {
      securityMonitoring.logSecurityEvent('RATE_LIMIT_EXCEEDED', {
        ip,
        url,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
      });
    }

    next();
  },

  // Authentication monitoring
  authMonitor: (req, res, next) => {
    const authHeader = req.get('Authorization');
    const url = req.url;
    const method = req.method;

    // Monitor failed authentication attempts
    if (url.includes('/auth') && method === 'POST' && !authHeader) {
      securityMonitoring.logSecurityEvent('AUTH_ATTEMPT_NO_TOKEN', {
        ip: req.ip,
        url,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
      });
    }

    next();
  }
};

module.exports = securityMonitoring;
