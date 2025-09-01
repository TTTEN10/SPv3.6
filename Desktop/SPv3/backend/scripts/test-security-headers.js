#!/usr/bin/env node

/**
 * Security Headers Test Script
 * 
 * This script tests the security headers implementation to ensure
 * all security measures are properly configured and working.
 */

const http = require('http');
const https = require('https');

const BASE_URL = process.env.TEST_URL || 'http://localhost:5000';

// Test endpoints
const endpoints = [
  '/health',
  '/api/auth/login',
  '/api/users/profile',
  '/api/security/csp-report'
];

// Expected security headers
const expectedHeaders = {
  'content-security-policy': true,
  'strict-transport-security': true,
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'x-xss-protection': '1; mode=block',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': true,
  'cross-origin-opener-policy': true,
  'cross-origin-resource-policy': true
};

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function testEndpoint(endpoint) {
  return new Promise((resolve, reject) => {
    const url = `${BASE_URL}${endpoint}`;
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.get(url, (res) => {
      const headers = res.headers;
      const results = {
        endpoint,
        statusCode: res.statusCode,
        headers: {},
        missing: [],
        incorrect: []
      };

      // Check each expected header
      Object.entries(expectedHeaders).forEach(([header, expectedValue]) => {
        const actualValue = headers[header.toLowerCase()];
        
        if (!actualValue) {
          results.missing.push(header);
        } else if (expectedValue !== true && actualValue !== expectedValue) {
          results.incorrect.push({
            header,
            expected: expectedValue,
            actual: actualValue
          });
        } else {
          results.headers[header] = actualValue;
        }
      });

      resolve(results);
    });

    req.on('error', (err) => {
      reject({ endpoint, error: err.message });
    });

    req.setTimeout(5000, () => {
      req.destroy();
      reject({ endpoint, error: 'Request timeout' });
    });
  });
}

function testCSPViolationReporting() {
  return new Promise((resolve, reject) => {
    const url = `${BASE_URL}/api/security/csp-report`;
    const protocol = url.startsWith('https') ? https : http;
    
    const postData = JSON.stringify({
      'csp-report': {
        'document-uri': 'http://localhost:3000',
        'violated-directive': 'script-src',
        'blocked-uri': 'http://malicious-site.com/script.js'
      }
    });

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = protocol.request(url, options, (res) => {
      resolve({
        endpoint: '/api/security/csp-report',
        statusCode: res.statusCode,
        success: res.statusCode === 204
      });
    });

    req.on('error', (err) => {
      reject({ endpoint: '/api/security/csp-report', error: err.message });
    });

    req.write(postData);
    req.end();
  });
}

function testRateLimiting() {
  return new Promise((resolve, reject) => {
    const url = `${BASE_URL}/health`;
    const protocol = url.startsWith('https') ? https : http;
    
    let requestCount = 0;
    const maxRequests = 5;
    const results = [];

    function makeRequest() {
      const req = protocol.get(url, (res) => {
        results.push({
          request: requestCount + 1,
          statusCode: res.statusCode,
          remaining: res.headers['x-ratelimit-remaining'],
          reset: res.headers['x-ratelimit-reset']
        });

        requestCount++;
        
        if (requestCount < maxRequests) {
          setTimeout(makeRequest, 100);
        } else {
          resolve(results);
        }
      });

      req.on('error', (err) => {
        reject({ error: err.message });
      });
    }

    makeRequest();
  });
}

async function runTests() {
  log('🔒 Security Headers Test Suite', 'bold');
  log('================================', 'blue');
  log(`Testing server at: ${BASE_URL}\n`, 'blue');

  let allTestsPassed = true;

  // Test 1: Security Headers
  log('1. Testing Security Headers...', 'yellow');
  for (const endpoint of endpoints) {
    try {
      const result = await testEndpoint(endpoint);
      
      if (result.missing.length > 0 || result.incorrect.length > 0) {
        log(`❌ ${endpoint} - FAILED`, 'red');
        if (result.missing.length > 0) {
          log(`   Missing headers: ${result.missing.join(', ')}`, 'red');
        }
        if (result.incorrect.length > 0) {
          result.incorrect.forEach(item => {
            log(`   Incorrect ${item.header}: expected "${item.expected}", got "${item.actual}"`, 'red');
          });
        }
        allTestsPassed = false;
      } else {
        log(`✅ ${endpoint} - PASSED`, 'green');
      }
    } catch (error) {
      log(`❌ ${endpoint} - ERROR: ${error.error}`, 'red');
      allTestsPassed = false;
    }
  }

  log('');

  // Test 2: CSP Violation Reporting
  log('2. Testing CSP Violation Reporting...', 'yellow');
  try {
    const result = await testCSPViolationReporting();
    if (result.success) {
      log(`✅ CSP Report Endpoint - PASSED (Status: ${result.statusCode})`, 'green');
    } else {
      log(`❌ CSP Report Endpoint - FAILED (Status: ${result.statusCode})`, 'red');
      allTestsPassed = false;
    }
  } catch (error) {
    log(`❌ CSP Report Endpoint - ERROR: ${error.error}`, 'red');
    allTestsPassed = false;
  }

  log('');

  // Test 3: Rate Limiting
  log('3. Testing Rate Limiting...', 'yellow');
  try {
    const results = await testRateLimiting();
    const hasRateLimitHeaders = results.some(r => r.remaining !== undefined);
    
    if (hasRateLimitHeaders) {
      log('✅ Rate Limiting Headers - PASSED', 'green');
      results.forEach(r => {
        log(`   Request ${r.request}: Status ${r.statusCode}, Remaining: ${r.remaining}`, 'blue');
      });
    } else {
      log('❌ Rate Limiting Headers - FAILED (No rate limit headers found)', 'red');
      allTestsPassed = false;
    }
  } catch (error) {
    log(`❌ Rate Limiting Test - ERROR: ${error.error}`, 'red');
    allTestsPassed = false;
  }

  log('');

  // Summary
  log('================================', 'blue');
  if (allTestsPassed) {
    log('🎉 ALL SECURITY TESTS PASSED!', 'green');
    log('Your security headers are properly configured.', 'green');
  } else {
    log('❌ SOME TESTS FAILED', 'red');
    log('Please review the failed tests and fix the issues.', 'red');
  }
  log('================================', 'blue');

  return allTestsPassed;
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTests().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    log(`Fatal error: ${error.message}`, 'red');
    process.exit(1);
  });
}

module.exports = { runTests, testEndpoint, testCSPViolationReporting, testRateLimiting };
