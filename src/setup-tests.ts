import '@testing-library/jest-dom/vitest';

// Supply an in-memory `localStorage` for tests. Do not read the global first:
// Node's getter can warn or throw without `--localstorage-file`.
//
// Do not stub `matchMedia` here. jsdom implements it and reports a light
// color scheme. A test that needs another result stubs it itself.
const store = new Map<string, string>();

const memoryStorage: Storage = {
  get length() {
    return store.size;
  },
  key: (index) => [...store.keys()][index] ?? null,
  getItem: (key) => store.get(key) ?? null,
  setItem: (key, value) => {
    store.set(key, String(value));
  },
  removeItem: (key) => {
    store.delete(key);
  },
  clear: () => {
    store.clear();
  },
};

Object.defineProperty(globalThis, 'localStorage', {
  value: memoryStorage,
  configurable: true,
});
