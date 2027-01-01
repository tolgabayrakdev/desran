CREATE TABLE users (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name              text NOT NULL,
  -- Uygulama her zaman küçük harfe çevirip kaydeder.
  email             text NOT NULL UNIQUE,
  password_hash     text NOT NULL,
  email_verified_at timestamptz,
  -- Şifre değişince artar; eski JWT'ler geçersiz olur.
  token_version     integer NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now()
);

-- Onay kodları ve şifre sıfırlama token'ları. Değerin kendisi değil özeti saklanır.
CREATE TABLE auth_tokens (
  user_id     uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  purpose     text NOT NULL CHECK (purpose IN ('verify_email', 'reset_password')),
  secret_hash text NOT NULL,
  attempts    integer NOT NULL DEFAULT 0,
  expires_at  timestamptz NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, purpose)
);

CREATE INDEX auth_tokens_secret_hash_idx ON auth_tokens (secret_hash);
