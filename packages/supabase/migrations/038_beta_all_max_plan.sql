-- 038: beta launch. Every account gets the Max plan until v2.0 is released.
--
-- Both plan resolvers return 'max' regardless of the stored tier or expiry, so
-- entitlements, apply quotas, AI quotas and Learn limits all use Max limits.
-- To end the beta at v2.0, restore the definitions from 011_entitlements.sql
-- (billing_effective_plan) and 007_learning.sql (learning_tier).
-- Idempotent.

CREATE OR REPLACE FUNCTION public.billing_effective_plan(p_user_id UUID)
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, extensions AS $$
  -- BETA_ALL_MAX_PLAN (until v2.0): every account is on Max.
  SELECT 'max'::TEXT;
$$;

CREATE OR REPLACE FUNCTION public.learning_tier(p_user_id UUID)
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  -- BETA_ALL_MAX_PLAN (until v2.0): every account is on Max.
  SELECT 'max'::TEXT;
$$;
