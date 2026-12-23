import mongoose from 'mongoose';

let mongoConnected = false;
let connectPromise = null;

/**
 * Connects to MongoDB via Mongoose when available.
 * Reuses the active connection across serverless invocations and falls back
 * gracefully when no MongoDB instance is configured or reachable.
 */
export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    mongoConnected = true;
    return true;
  }

  const configuredUri = process.env.MONGODB_URI?.trim();
  // On serverless platforms (e.g. Vercel), skip connecting to localhost if no URI is configured.
  if (process.env.VERCEL && !configuredUri) {
    mongoConnected = false;
    return false;
  }

  if (connectPromise) return connectPromise;

  const uri = configuredUri || 'mongodb://127.0.0.1:27017/guru_aadnya';
  connectPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: configuredUri ? 5000 : 2500,
    })
    .then(() => {
      mongoConnected = true;
      console.log('[db] Connected to MongoDB');
      return true;
    })
    .catch((err) => {
      mongoConnected = false;
      connectPromise = null;
      console.warn(
        `[db] MongoDB unavailable (${err.message}). Running with fallback persistence.`
      );
      return false;
    });

  return connectPromise;
}

export function isMongoReady() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
