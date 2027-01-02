import { createClient } from '@libsql/client'

// Turso when deployed, a local SQLite file otherwise
const client = createClient({
    url: process.env.TURSO_DATABASE_URL || 'file:wordle.db',
    authToken: process.env.TURSO_AUTH_TOKEN
})

export const run = (sql, ...args) => client.execute({ sql, args })
export const all = async (sql, ...args) => (await run(sql, ...args)).rows.map((row) => ({ ...row }))
export const get = async (sql, ...args) => (await all(sql, ...args))[0]

await client.batch([
    `CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE,
        isDeleted BOOLEAN DEFAULT 0, profile_pic_url TEXT DEFAULT '', password TEXT, date_joined TEXT)`,
    `CREATE TABLE IF NOT EXISTS streaks(user_id INTEGER PRIMARY KEY, last_correct_day TEXT DEFAULT '',
        last_played_day TEXT DEFAULT '', streak INTEGER DEFAULT 0)`,
    `CREATE TABLE IF NOT EXISTS wotd(id INTEGER PRIMARY KEY AUTOINCREMENT, wotd TEXT UNIQUE, definition TEXT, day TEXT)`
], 'write')

// One row per player per day, for the admin dashboard
await run(`CREATE TABLE IF NOT EXISTS games(day TEXT, player TEXT, guest BOOLEAN, word TEXT,
    won BOOLEAN, rounds INTEGER, hinted BOOLEAN, PRIMARY KEY(day, player))`)

// adds the column to existing databases; fails harmlessly once it's there
await run(`ALTER TABLE users ADD COLUMN is_admin BOOLEAN DEFAULT 0`).catch((error) => {
    if(!String(error.message).includes('duplicate column')) throw error
})

// usernames are unique whatever the capitals; skipped if old accounts already clash
await run(`CREATE UNIQUE INDEX IF NOT EXISTS users_name ON users(lower(name))`)
    .catch((error) => console.warn('Duplicate usernames exist:', error.message))

// the coloured squares of each game, for the history page
await run(`ALTER TABLE games ADD COLUMN pattern TEXT`).catch((error) => {
    if(!String(error.message).includes('duplicate column')) throw error
})

await run(`CREATE TABLE IF NOT EXISTS feedback(id INTEGER PRIMARY KEY AUTOINCREMENT, created TEXT,
    user_id INTEGER, category TEXT, rating INTEGER, message TEXT)`)
