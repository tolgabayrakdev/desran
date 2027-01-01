import path from 'node:path';
import dotenv from 'dotenv';

// Komut hangi klasörden çalıştırılırsa çalıştırılsın server/.env okunur.
dotenv.config({ path: path.resolve(import.meta.dirname, '../../.env'), quiet: true });

const required = ['DB_HOST', 'DB_NAME', 'DB_USER', 'JWT_SECRET', 'SMTP_USER', 'SMTP_PASSWORD'];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  throw new Error(`Eksik ortam değişkenleri: ${missing.join(', ')} (.env.example dosyasına bak)`);
}

const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  corsOrigins,
  appUrl: (process.env.APP_URL || corsOrigins[0]).replace(/\/+$/, ''),
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 465,
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    fromName: process.env.MAIL_FROM_NAME || 'desran',
  },
};
