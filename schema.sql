-- Seabed database. Paste this whole file into the D1 console once (see README).
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  nick TEXT,
  pass_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS days (
  user_id INTEGER NOT NULL,
  day TEXT NOT NULL,
  start INTEGER NOT NULL,
  throws TEXT NOT NULL,
  updated INTEGER,
  PRIMARY KEY (user_id, day)
);
CREATE TABLE IF NOT EXISTS parties (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  owner INTEGER NOT NULL,
  created_day TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS members (
  code TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  joined INTEGER NOT NULL,
  PRIMARY KEY (code, user_id)
);
CREATE INDEX IF NOT EXISTS members_user ON members (user_id);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);
