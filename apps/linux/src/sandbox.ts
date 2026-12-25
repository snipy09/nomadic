import fs from 'fs';

function readProcFile(file: string): string | null {
  try {
    return fs.readFileSync(file, 'utf8').trim();
  } catch {
    return null;
  }
}

/** Whether Chromium's user-namespace sandbox can start on this machine. */
export function canUseNamespaceSandbox(read: (file: string) => string | null = readProcFile): boolean {
  if (read('/proc/sys/kernel/apparmor_restrict_unprivileged_userns') === '1') return false;
  if (read('/proc/sys/kernel/unprivileged_userns_clone') === '0') return false;
  if (read('/proc/sys/user/max_user_namespaces') === '0') return false;
  return true;
}
