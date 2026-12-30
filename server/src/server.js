import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { env } from './config/env.js';

let server;

async function start() {
  await connectDB();
  server = app.listen(env.port, () => {
    console.log(`[API] LIFE OS 2027 server running on http://localhost:${env.port}`);
  });
}

async function shutdown(signal) {
  console.log(`[API] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  } else {
    await disconnectDB();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch((err) => {
  console.error('[FATAL] Server failed to start:', err);
  process.exit(1);
});
