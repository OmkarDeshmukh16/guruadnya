import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { DEFAULT_STORIES, DEFAULT_TRUST_DATA } from './defaults.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Serverless filesystems (e.g. Vercel) are read-only outside os.tmpdir().
const STORE_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), 'guru-aadnya-dev-store.json')
  : path.join(__dirname, 'dev-store.json');

const EMPTY_STORE = {
  trust: DEFAULT_TRUST_DATA,
  stories: DEFAULT_STORIES,
  volunteers: [],
  reports: [],
  adoptions: [],
  contacts: [],
  donations: [],
};

let memoryStore = null;

async function readStore() {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    return { ...structuredClone(EMPTY_STORE), ...JSON.parse(raw) };
  } catch {
    const fallback = memoryStore ? structuredClone(memoryStore) : structuredClone(EMPTY_STORE);
    await writeStore(fallback);
    return fallback;
  }
}

async function writeStore(data) {
  memoryStore = structuredClone(data);
  try {
    await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Keep serving from memory if the filesystem is not writable.
  }
}

export async function getLocalTrust() {
  const store = await readStore();
  return store.trust;
}

export async function getLocalStories(category) {
  const store = await readStore();
  if (!category || category === 'All') return store.stories;
  return store.stories.filter((s) => s.category === category);
}

export async function appendLocalSubmission(bucket, payload) {
  const store = await readStore();
  const entry = {
    _id: `${bucket}_${Date.now()}`,
    ...payload,
    createdAt: new Date().toISOString(),
  };
  store[bucket] = [entry, ...(store[bucket] || [])];
  await writeStore(store);
  return entry;
}

export async function listLocalSubmissions(bucket) {
  const store = await readStore();
  return store[bucket] || [];
}
