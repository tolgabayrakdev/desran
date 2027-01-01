import { query } from '../config/db.js';

/** E-posta zaten kayıtlıysa undefined döner. */
export const create = async ({ name, email, passwordHash }) => {
  const { rows } = await query(
    `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING RETURNING *`,
    [name, email, passwordHash],
  );
  return rows[0];
};

export const findByEmail = async (email) => {
  const { rows } = await query('SELECT * FROM users WHERE email = $1', [email]);
  return rows[0];
};

export const findById = async (id) => {
  const { rows } = await query('SELECT * FROM users WHERE id = $1', [id]);
  return rows[0];
};

export const deleteUnverified = (id) =>
  query('DELETE FROM users WHERE id = $1 AND email_verified_at IS NULL', [id]);

export const markVerified = async (id) => {
  const { rows } = await query(
    `WITH used AS (
       DELETE FROM auth_tokens WHERE user_id = $1 AND purpose = 'verify_email'
     )
     UPDATE users SET email_verified_at = now()
     WHERE id = $1 AND email_verified_at IS NULL RETURNING *`,
    [id],
  );
  return rows[0];
};

/**
 * Sıfırlama token'ını tek seferde tüketip şifreyi değiştirir. Bağlantı e-postaya
 * gittiği için adres de onaylanmış sayılır. Token geçersizse undefined döner.
 */
export const resetPassword = async ({ secretHash, passwordHash }) => {
  const { rows } = await query(
    `WITH used AS (
       DELETE FROM auth_tokens
       WHERE purpose = 'reset_password' AND secret_hash = $1 AND expires_at > now()
       RETURNING user_id
     )
     UPDATE users SET
       password_hash = $2,
       token_version = token_version + 1,
       email_verified_at = COALESCE(email_verified_at, now())
     FROM used WHERE users.id = used.user_id
     RETURNING users.id`,
    [secretHash, passwordHash],
  );
  return rows[0];
};
