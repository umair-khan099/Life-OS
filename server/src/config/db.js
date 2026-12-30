import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

export async function connectDB() {
  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: env.isProd ? 10000 : 2500,
    });
    console.log(`[DB] Connected to MongoDB at ${mongoose.connection.host}/${mongoose.connection.name}`);
    return { mode: 'external', uri: env.mongoUri };
  } catch (err) {
    if (env.isProd || !env.useMemoryDbFallback) {
      console.error('[DB] MongoDB connection failed:', err.message);
      throw err;
    }

    console.warn(`[DB] Could not reach ${env.mongoUri} (${err.message}). Starting local MongoMemoryServer...`);
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbName: 'life_os_2027',
      },
    });
    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    console.log(`[DB] Connected to local MongoMemoryServer (${uri}). Data persists for this server session; set MONGODB_URI for permanent storage.`);
    return { mode: 'memory', uri };
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
