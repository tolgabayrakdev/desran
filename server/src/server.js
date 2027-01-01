import app from './app.js';
import { pool } from './config/db.js';
import { env } from './config/env.js';

const server = app.listen(env.port, (err) => {
  if (err) {
    console.error('Sunucu başlatılamadı:', err.message);
    process.exit(1);
  }
  console.log(`Server çalışıyor: http://localhost:${env.port}`);
});

const shutdown = () => {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
