import path from 'path';
import { defineConfig } from 'vite';
import { electronRendererConfig } from '../../packages/app-ui/tooling/electron-renderer.mjs';
import { buildContentSecurityPolicy } from '../../packages/app-core/src/shared/csp';

// Linux renderer: the shared UI (packages/app-ui) with VITE_PLATFORM=linux (the desktop UI), entry renderer/main.tsx.
export default defineConfig(
  electronRendererConfig({
    appDir: path.resolve(__dirname),
    platform: 'linux',
    port: 5177,
    contentSecurityPolicy: buildContentSecurityPolicy(),
  })
);
