-- Link shortener (workers/shortener.js) — Cloudflare D1 schema.
--
-- Apply (remote):
--   wrangler d1 execute omnilyth-links --remote --file=workers/shortener.sql
--
-- The short code is `id` in base62. AUTOINCREMENT keeps a deleted id from being
-- given to a later link.

CREATE TABLE IF NOT EXISTS links (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  url        TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,                    -- ms since epoch
  expires_at INTEGER NOT NULL                     -- ms since epoch
);

CREATE INDEX IF NOT EXISTS links_expires_at ON links (expires_at);
