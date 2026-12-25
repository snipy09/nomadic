import { describe, expect, it } from 'vitest';
import { canUseNamespaceSandbox } from '../sandbox';

describe('canUseNamespaceSandbox', () => {
  it('allows the sandbox when no restrictive kernel setting is set', () => {
    expect(canUseNamespaceSandbox(() => null)).toBe(true);
  });

  it('blocks the sandbox where AppArmor restricts unprivileged user namespaces', () => {
    const values: Record<string, string> = { '/proc/sys/kernel/apparmor_restrict_unprivileged_userns': '1' };
    expect(canUseNamespaceSandbox((file) => values[file] ?? null)).toBe(false);
  });

  it('blocks the sandbox where unprivileged user namespaces are off or exhausted', () => {
    expect(canUseNamespaceSandbox((file) => (file.endsWith('unprivileged_userns_clone') ? '0' : null))).toBe(false);
    expect(canUseNamespaceSandbox((file) => (file.endsWith('max_user_namespaces') ? '0' : null))).toBe(false);
  });
});
