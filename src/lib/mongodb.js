import mongoose from 'mongoose';

// Global cache so hot reloads and serverless invocations reuse one connection.
const cached = globalThis.__codehuntMongo || (globalThis.__codehuntMongo = {
  conn: null,
  promise: null,
  failedAt: 0,
});

// After a failed attempt, do not retry for this long (keeps pages snappy offline).
const RETRY_COOLDOWN_MS = 30_000;

/**
 * Returns a connected mongoose instance, or `null` when MONGODB_URI is missing
 * or the database is unreachable. Callers MUST handle `null` by serving
 * fallback data - this helper never throws.
 */
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (cached.conn && mongoose.connection.readyState === 1) return cached.conn;

  if (cached.failedAt && Date.now() - cached.failedAt < RETRY_COOLDOWN_MS) {
    return null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 3000,
        connectTimeoutMS: 3000,
        maxPoolSize: 5,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
    cached.failedAt = 0;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    cached.failedAt = Date.now();
    console.warn('[codehunt] MongoDB unreachable, serving fallback data:', error?.message);
    return null;
  }
}

export function isDatabaseConfigured() {
  return Boolean(process.env.MONGODB_URI);
}
