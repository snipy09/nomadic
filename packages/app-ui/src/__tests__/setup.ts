// Node 26 defines `localStorage` / `sessionStorage` globals that return undefined without --localstorage-file, so
// vitest's jsdom environment leaves Node's versions in place instead of jsdom's. Point them at jsdom's storage.
const jsdomWindow = (globalThis as unknown as { jsdom?: { window: Window } }).jsdom?.window;
if (jsdomWindow) {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    if (typeof (globalThis as unknown as Record<string, unknown>)[key] === 'undefined') {
      Object.defineProperty(globalThis, key, { configurable: true, get: () => jsdomWindow[key] });
    }
  }
}
