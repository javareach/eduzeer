// Storage for Eduzeer: Netlify Blobs in production and `netlify dev`,
// an in-memory store in tests (set globalThis.__EDUZEER_TEST_STORE__ = true).
const memory = new Map();

function memoryStore(name) {
  const key = k => `${name}/${k}`;
  return {
    async get(k, opts = {}) {
      if (!memory.has(key(k))) return null;
      const v = memory.get(key(k));
      return opts.type === "json" ? JSON.parse(v) : v;
    },
    async set(k, v) { memory.set(key(k), String(v)); },
    async setJSON(k, v) { memory.set(key(k), JSON.stringify(v)); },
    async delete(k) { memory.delete(key(k)); },
    async list({ prefix = "" } = {}) {
      const blobs = [...memory.keys()].filter(k => k.startsWith(key(prefix))).map(k => ({ key: k.slice(name.length + 1) }));
      return { blobs };
    },
  };
}

export function resetMemoryStore() { memory.clear(); }

export async function openStore(name) {
  if (globalThis.__EDUZEER_TEST_STORE__) return memoryStore(name);
  const { getStore } = await import("@netlify/blobs");
  return getStore({ name, consistency: "strong" });
}
