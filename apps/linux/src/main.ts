import { app, Menu } from 'electron';
import { startDesktopApp } from '@nomadic/app-core/main/app';
import { linuxMenuTemplate } from './menu.js';
import { canUseNamespaceSandbox } from './sandbox.js';

/**
 * Nomadic for Linux: the shared desktop app (packages/app-core) packaged as an AppImage.
 *
 * - The Chromium sandbox stays on where the kernel allows unprivileged user namespaces. An AppImage cannot carry
 *   the setuid chrome-sandbox helper (its squashfs is mounted nosuid), so on machines that restrict user
 *   namespaces (Ubuntu 24.04's AppArmor setting, Debian's unprivileged_userns_clone=0) Chromium would exit before
 *   the window opens; those machines, and NOMADIC_DISABLE_SANDBOX=true, run without the sandbox instead.
 * - Hardware acceleration is on, as on macOS; NOMADIC_DISABLE_GPU=true turns it off for VMs and remote sessions.
 * - Closing the window quits (the Linux convention) and a standard menu bar keeps Ctrl+C / Ctrl+V / Ctrl+Q working.
 */
function configureChromium(): void {
  if (process.env.NOMADIC_DISABLE_SANDBOX === 'true' || !canUseNamespaceSandbox()) {
    app.commandLine.appendSwitch('no-sandbox');
  } else {
    app.enableSandbox();
  }
  if (process.env.NOMADIC_DISABLE_GPU === 'true') app.disableHardwareAcceleration();
  app.commandLine.appendSwitch('disable-background-timer-throttling');
  app.commandLine.appendSwitch('js-flags', '--max-old-space-size=512');
}

startDesktopApp({
  id: 'linux',
  configureChromium,
  keepRunningWithoutWindows: false,
  onReady: () => Menu.setApplicationMenu(Menu.buildFromTemplate(linuxMenuTemplate('Nomadic'))),
});
