import { query } from '../config/db.js';

export const getDatabaseInfo = async () => {
  const { rows } = await query(
    'SELECT current_database() AS database, NOW() AS server_time',
  );
  return rows[0];
};
