import pg from 'pg';
import { env } from './env.js';

export const pool = new pg.Pool({
  ...env.db,
  max: 10,
  connectionTimeoutMillis: 5000,
});

// Boştaki bir bağlantı koparsa process'in çökmesini engeller.
pool.on('error', (err) => {
  console.error('Beklenmeyen PostgreSQL hatası:', err.message);
});

export const query = (text, params) => pool.query(text, params);
