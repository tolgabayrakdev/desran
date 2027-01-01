import fs from 'node:fs/promises';
import path from 'node:path';
import { pool } from '../config/db.js';

const dir = path.resolve(import.meta.dirname, '../db/migrations');

let client;
try {
  client = await pool.connect();
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`);

  const { rows } = await client.query('SELECT name FROM schema_migrations');
  const applied = new Set(rows.map((row) => row.name));
  const files = (await fs.readdir(dir)).filter((file) => file.endsWith('.sql')).sort();
  const pending = files.filter((file) => !applied.has(file));

  for (const file of pending) {
    const sql = await fs.readFile(path.join(dir, file), 'utf8');
    await client.query('BEGIN');
    try {
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }
    console.log(`Uygulandı: ${file}`);
  }
  if (pending.length === 0) console.log('Veritabanı güncel.');
} catch (err) {
  console.error('Migration başarısız:', err.message || err.code);
  process.exitCode = 1;
} finally {
  client?.release();
  await pool.end();
}
