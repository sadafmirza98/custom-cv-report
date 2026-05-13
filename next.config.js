/** @type {import('next').NextConfig} */

// ─── Node 25 localStorage polyfill ───────────────────────────────────────────
// Node 25 ships a stub `localStorage` global whose methods throw unless
// --localstorage-file is passed. Next.js SSR (and zustand persist middleware)
// call localStorage.getItem on the server, crashing with
// "localStorage.getItem is not a function".
// We replace the broken stub with a safe no-op Map-backed implementation
// before Next.js boots its server renderer.
if (typeof globalThis.localStorage === 'object') {
  const store = new Map()
  globalThis.localStorage = {
    getItem:    (k)    => store.get(k) ?? null,
    setItem:    (k, v) => store.set(k, String(v)),
    removeItem: (k)    => store.delete(k),
    clear:      ()     => store.clear(),
    key:        (i)    => [...store.keys()][i] ?? null,
    get length()       { return store.size },
  }
}

const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  transpilePackages: ['three'],
}

module.exports = nextConfig
