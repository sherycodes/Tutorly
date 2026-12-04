import { describe, expect, it } from 'vitest';
import { getSafeRedirect } from './utils';

describe('getSafeRedirect', () => {
  it('returns a path on this site', () => {
    expect(getSafeRedirect('/companions/123')).toBe('/companions/123');
  });

  it('keeps the query string of a path on this site', () => {
    expect(getSafeRedirect('/companions?subject=math')).toBe('/companions?subject=math');
  });

  it('falls back to /dashboard when next is missing or empty', () => {
    expect(getSafeRedirect(null)).toBe('/dashboard');
    expect(getSafeRedirect(undefined)).toBe('/dashboard');
    expect(getSafeRedirect('')).toBe('/dashboard');
  });

  it('blocks a full URL to another site', () => {
    expect(getSafeRedirect('https://evil.com')).toBe('/dashboard');
  });

  it('blocks a path without a leading slash', () => {
    expect(getSafeRedirect('dashboard')).toBe('/dashboard');
  });

  it('blocks a protocol-relative URL starting with //', () => {
    expect(getSafeRedirect('//evil.com')).toBe('/dashboard');
  });

  it('blocks a URL starting with /\\ that browsers treat as //', () => {
    expect(getSafeRedirect('/\\evil.com')).toBe('/dashboard');
  });

  it('uses a custom fallback when one is given', () => {
    expect(getSafeRedirect(null, '/sign-in')).toBe('/sign-in');
    expect(getSafeRedirect('https://evil.com', '/sign-in')).toBe('/sign-in');
  });
});
