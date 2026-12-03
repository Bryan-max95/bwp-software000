BEGIN;
CREATE TABLE IF NOT EXISTS visitor_challenge_uses (
  challenge_id uuid PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS visitor_challenge_uses_expiry ON visitor_challenge_uses (expires_at);
COMMIT;
