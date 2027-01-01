import { createClient } from '@libsql/client'

// Turso when deployed, a local SQLite file otherwise
const client = createClient({
    url: process.env.TURSO_DATABASE_URL || 'file:woordjie.db',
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
