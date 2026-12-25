import type { UserConfig } from 'vite';

export interface ElectronRendererOptions {
  /** The app folder (apps/desktop, apps/mac, apps/linux). */
  appDir: string;
  platform: 'windows' | 'mac' | 'linux';
  /** Dev server port (5173 Windows, 5176 Mac, 5177 Linux). */
  port: number;
  contentSecurityPolicy: string;
}

export declare function electronRendererConfig(options: ElectronRendererOptions): UserConfig;
