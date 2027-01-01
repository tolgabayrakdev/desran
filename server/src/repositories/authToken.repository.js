import { query } from '../config/db.js';

/**
 * Eskisinin yerine yeni kod/token yazar. Öncekinin üzerinden cooldownSeconds
 * geçmediyse hiçbir şey yapmaz ve false döner.
 */
export const issue = async ({ userId, purpose, secretHash, ttlMinutes, cooldownSeconds }) => {
  const { rowCount } = await query(
    `INSERT INTO auth_tokens (user_id, purpose, secret_hash, expires_at)
     VALUES ($1, $2, $3, now() + make_interval(mins => $4))
     ON CONFLICT (user_id, purpose) DO UPDATE SET
       secret_hash = EXCLUDED.secret_hash,
       expires_at = EXCLUDED.expires_at,
       attempts = 0,
       created_at = now()
     WHERE auth_tokens.created_at <= now() - make_interval(secs => $5)`,
    [userId, purpose, secretHash, ttlMinutes, cooldownSeconds],
  );
  return rowCount > 0;
};

/** Bir deneme hakkı harcar ve kodun özetini döner; süre veya hak bittiyse undefined. */
export const claimAttempt = async ({ userId, purpose, maxAttempts }) => {
  const { rows } = await query(
    `UPDATE auth_tokens SET attempts = attempts + 1
     WHERE user_id = $1 AND purpose = $2 AND expires_at > now() AND attempts < $3
     RETURNING secret_hash`,
    [userId, purpose, maxAttempts],
  );
  return rows[0]?.secret_hash;
};
