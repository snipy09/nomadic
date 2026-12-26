import { describe, it, expect } from 'vitest';
import { normalizeTier, getTierLevel, hasFeatureAccess, getTierDisplayName } from '../utils/tier-utils';

describe('Tier gating during the open beta (every account on Max)', () => {
  it('treats every stored tier as Max', () => {
    for (const tier of [
      'free',
      'trial',
      null,
      undefined,
      'pro',
      'lite',
      'learner_pro',
      'seeker',
      'max',
      'enterprise',
      'lifetime',
      'turbo',
    ]) {
      expect(normalizeTier(tier)).toBe('max');
    }
  });

  it('ranks every account at Max level', () => {
    expect(getTierLevel('free')).toBe(2);
    expect(getTierLevel('pro')).toBe(2);
    expect(getTierLevel('max')).toBe(2);
  });

  it('unlocks every feature for every account', () => {
    for (const tier of ['free', 'pro', 'max']) {
      expect(hasFeatureAccess(tier, 'pro')).toBe(true);
      expect(hasFeatureAccess(tier, 'max')).toBe(true);
    }
  });

  it('shows plan names with no price', () => {
    expect(getTierDisplayName('free')).toBe('Max Plan');
    expect(getTierDisplayName('pro')).toBe('Max Plan');
    expect(getTierDisplayName('max')).toBe('Max Plan');
    expect(getTierDisplayName('pro')).not.toContain('₹');
  });
});
