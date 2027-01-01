import { pool } from '../config/db.js';
import { getDatabaseInfo } from '../repositories/health.repository.js';

try {
  const info = await getDatabaseInfo();
  console.log(`Bağlantı başarılı: ${info.database} (${info.server_time.toISOString()})`);
} catch (err) {
  console.error('Bağlantı başarısız:', err.message || err.code);
  process.exitCode = 1;
} finally {
  await pool.end();
}
