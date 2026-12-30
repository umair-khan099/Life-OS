import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/life_os_2027',
  useMemoryDbFallback: process.env.USE_MEMORY_DB_FALLBACK !== 'false',
  jwtSecret: process.env.JWT_SECRET || 'dev-fallback-secret-change-in-production-2027',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'lifeos_token',
};
