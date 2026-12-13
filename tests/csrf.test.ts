import { test, describe } from 'node:test';
import { strict as assert } from 'node:assert';

describe('CSRF Protection', () => {
  // Test the CSRF validation logic
  function validateCSRFOrigin(
    origin: string | null,
    referer: string | null,
    host: string | null
  ): boolean {
    if (!host) return false;

    // Try origin header first, then referer
    const urlString = origin || referer;
    if (!urlString) return false;

    try {
      const url = new URL(urlString);
      return url.host === host;
    } catch {
      return false;
    }
  }

  test('should allow valid origin', () => {
    assert.equal(validateCSRFOrigin('http://localhost:3000', null, 'localhost:3000'), true);
  });

  test('should allow valid referer when origin is missing', () => {
    assert.equal(validateCSRFOrigin(null, 'http://localhost:3000/page', 'localhost:3000'), true);
  });

  test('should reject mismatched origin', () => {
    assert.equal(validateCSRFOrigin('http://evil.com', null, 'localhost:3000'), false);
  });

  test('should reject mismatched referer', () => {
    assert.equal(validateCSRFOrigin(null, 'http://evil.com/page', 'localhost:3000'), false);
  });

  test('should reject when both origin and referer are missing', () => {
    assert.equal(validateCSRFOrigin(null, null, 'localhost:3000'), false);
  });

  test('should handle different ports', () => {
    assert.equal(validateCSRFOrigin('http://localhost:3000', null, 'localhost:3001'), false);
  });

  test('should handle HTTPS', () => {
    assert.equal(validateCSRFOrigin('https://example.com', null, 'example.com'), true);
  });

  test('should reject invalid URL in origin', () => {
    assert.equal(validateCSRFOrigin('not-a-url', null, 'example.com'), false);
  });

  test('should reject invalid URL in referer', () => {
    assert.equal(validateCSRFOrigin(null, 'not-a-url', 'example.com'), false);
  });

  test('should reject when host is null', () => {
    assert.equal(validateCSRFOrigin('http://localhost:3000', null, null), false);
  });
});


