# Nomadic for Linux (`apps/linux`)

Project-wide context: [`context/README.md`](../../context/README.md). The Linux app is the shared desktop app
(`packages/app-core` + `packages/app-ui`) packaged as a single x64 AppImage, `Nomadic-<version>-linux-<arch>.AppImage`.

## What this folder owns

Only what is specific to Linux.

| File                     | What it does                                                                                                                                                                                                                                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/main.ts`            | Linux entry: the Chromium sandbox stays on where unprivileged user namespaces are allowed, off where the kernel restricts them (Ubuntu 24.04 AppArmor, Debian `unprivileged_userns_clone=0`) or `NOMADIC_DISABLE_SANDBOX=true`; `NOMADIC_DISABLE_GPU=true` turns GPU acceleration off; then `startDesktopApp({ id: 'linux', … })`. |
| `src/sandbox.ts`         | `canUseNamespaceSandbox`, the /proc/sys check behind that choice. Tested in `src/__tests__/sandbox.test.ts`.                                                                                                                                                                                                                       |
| `src/menu.ts`            | The Linux menu bar (File → Quit, Edit, View, Help). Tested in `src/__tests__/menu.test.ts`.                                                                                                                                                                                                                                        |
| `renderer/`              | `index.html`, `main.tsx` (`mountApp()` from `packages/app-ui`), `public/assets`.                                                                                                                                                                                                                                                   |
| `vite.config.ts`         | Shared renderer config with `VITE_PLATFORM=linux` (the UI treats it as the Windows desktop UI), dev port 5177.                                                                                                                                                                                                                     |
| `build-main.mjs`         | Bundles `src/main.ts` + the shared preload.                                                                                                                                                                                                                                                                                        |
| `package.json` → `build` | electron-builder AppImage, x64. The icon is `assets/logo-icon.png` (1024×1024).                                                                                                                                                                                                                                                    |
| `CONTEXT.md`             | This file.                                                                                                                                                                                                                                                                                                                         |

## Commands

```
npm run build:linux                         # out/main + out/renderer
npm run dev:linux                           # Vite (5177) + Electron
npm run package:linux                       # dist-electron/Nomadic-<version>-linux-<arch>.AppImage
cd apps/linux; npm run package:linux        # same, from the app folder
```

Run the AppImage: `chmod +x Nomadic-*.AppImage && ./Nomadic-*.AppImage`. On machines without FUSE:
`./Nomadic-*.AppImage --appimage-extract-and-run`.

## Runtime facts

- User data: `~/.config/Nomadic` (`app.setPath('userData', …)` in `packages/app-core/src/main/app.ts`).
- Updates are off on Linux for now: Settings → Updates says to install a newer AppImage
  (`packages/app-core/src/main/services/updates-runtime.ts`). Turning them on needs a published update feed.
- Apply opens the user's browser only if `packages/automation/src/user-browser.ts` finds one on Linux; check that
  before calling apply supported here.
- No code signing: the AppImage is unsigned.
