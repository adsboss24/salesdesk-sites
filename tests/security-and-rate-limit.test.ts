import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRateLimit, getClientIp, resetRateLimitStore } from '../src/lib/rate-limit';

test('getClientIp extracts first forwarded IP or falls back to x-real-ip', () => {
  const req1 = new Request('https://sites.salesdesk-ai.com/api/leads', {
    headers: { 'x-forwarded-for': '203.0.113.10, 10.0.0.1' },
  });
  assert.equal(getClientIp(req1), '203.0.113.10');

  const req2 = new Request('https://sites.salesdesk-ai.com/api/leads', {
    headers: { 'x-real-ip': '198.51.100.5' },
  });
  assert.equal(getClientIp(req2), '198.51.100.5');

  const req3 = new Request('https://sites.salesdesk-ai.com/api/leads');
  assert.equal(getClientIp(req3), 'unknown');
});

test('checkRateLimit enforces fixed-window limits and resets after windowMs', () => {
  resetRateLimitStore();
  const baseTime = 1_700_000_000_000;

  for (let i = 0; i < 3; i++) {
    const res = checkRateLimit('leads:1.2.3.4', { limit: 3, windowMs: 60_000, now: baseTime + i });
    assert.equal(res.allowed, true);
  }

  const blocked = checkRateLimit('leads:1.2.3.4', { limit: 3, windowMs: 60_000, now: baseTime + 100 });
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);

  // Different IP is isolated
  const otherIp = checkRateLimit('leads:5.6.7.8', { limit: 3, windowMs: 60_000, now: baseTime + 100 });
  assert.equal(otherIp.allowed, true);

  // Resets after window expires
  const afterWindow = checkRateLimit('leads:1.2.3.4', { limit: 3, windowMs: 60_000, now: baseTime + 60_001 });
  assert.equal(afterWindow.allowed, true);
  assert.equal(afterWindow.remaining, 2);
});
