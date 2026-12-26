import type { PlanId } from './plans';

/**
 * Beta launch: every account gets the Max plan until v2.0 is released.
 * Set to false at v2.0 and drop migration 038 to restore Free/Pro/Max limits.
 */
export const BETA_ALL_MAX_PLAN = true;

/** The plan used for gating: Max for everyone while the beta switch is on. */
export function effectivePlan(tier?: string | null): PlanId {
  return BETA_ALL_MAX_PLAN ? 'max' : normalizeTier(tier);
}

/**
 * Maps any stored tier string (users_profile.subscription_tier, legacy aliases)
 * to a plan. Unknown, empty and 'trial' are Free.
 */
export function normalizeTier(tier?: string | null): PlanId {
  const t = String(tier ?? '')
    .toLowerCase()
    .trim();
  if (['max', 'seeker_max', 'lifetime', 'enterprise', 'turbo'].includes(t)) return 'max';
  if (['pro', 'lite', 'learner_pro', 'seeker_pro', 'learner', 'seeker'].includes(t)) return 'pro';
  return 'free';
}

const RANK: Record<PlanId, number> = { free: 0, pro: 1, max: 2 };

export function tierRank(tier?: string | null): number {
  return RANK[normalizeTier(tier)];
}

export function hasPlanAccess(userTier: string | null | undefined, required: PlanId): boolean {
  return RANK[effectivePlan(userTier)] >= RANK[required];
}
