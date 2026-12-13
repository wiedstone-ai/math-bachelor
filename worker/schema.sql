CREATE TABLE IF NOT EXISTS reminders (
    email TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    channel TEXT NOT NULL CHECK (channel IN ('telegram', 'discord')),
    discord_mode TEXT DEFAULT 'webhook',
    target TEXT NOT NULL,
    reminder_hour INTEGER NOT NULL DEFAULT 19,
    reminder_minute INTEGER NOT NULL DEFAULT 0,
    enabled INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
