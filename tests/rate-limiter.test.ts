import { test, describe, before, after } from 'node:test';
import { strict as assert } from 'node:assert';

describe('Rate Limiting', () => {
  // Simple rate limiter test logic
  let limiter: Map<string, { attempts: number; resetAt: Date }> = new Map();

  function checkRateLimit(ip: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean {
    const now = new Date();
    const record = limiter.get(ip);

    if (!record || record.resetAt < now) {
      limiter.set(ip, { attempts: 1, resetAt: new Date(now.getTime() + windowMs) });
      return true;
    }

    if (record.attempts >= maxAttempts) {
      return false;
    }

    record.attempts++;
    return true;
  }

  test('should allow first attempt', () => {
    limiter.clear();
    assert.equal(checkRateLimit('192.168.1.1'), true);
  });

  test('should allow up to 5 attempts', () => {
    limiter.clear();
    for (let i = 0; i < 5; i++) {
      assert.equal(checkRateLimit('192.168.1.1'), true);
    }
  });

  test('should block 6th attempt', () => {
    limiter.clear();
    for (let i = 0; i < 5; i++) {
      checkRateLimit('192.168.1.1');
    }
    assert.equal(checkRateLimit('192.168.1.1'), false);
  });

  test('should track different IPs separately', () => {
    limiter.clear();
    for (let i = 0; i < 5; i++) {
      checkRateLimit('192.168.1.1');
    }
    assert.equal(checkRateLimit('192.168.1.1'), false);
    assert.equal(checkRateLimit('192.168.1.2'), true);
  });

  test('should reset after window expires', (t, done) => {
    limiter.clear();
    for (let i = 0; i < 5; i++) {
      checkRateLimit('192.168.1.1', 5, 100);
    }
    assert.equal(checkRateLimit('192.168.1.1'), false);

    setTimeout(() => {
      assert.equal(checkRateLimit('192.168.1.1'), true);
      done();
    }, 150);
  });
});
