import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'node:url'

const db = new DatabaseSync(fileURLToPath(new URL('../wordle.db', import.meta.url)))

//  Creates database tables

// Users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        isDeleted BOOLEAN DEFAULT 0,
        profile_pic_url TEXT DEFAULT '',
        password TEXT,
        date_joined TEXT
    )    
`)

// Streaks table
db.exec(`
    CREATE TABLE IF NOT EXISTS streaks(
        user_id INTEGER PRIMARY KEY,
        last_correct_day TEXT DEFAULT '',
        last_played_day TEXT DEFAULT '',
        streak INTEGER DEFAULT 0
    )
`)

// Word of the day table
db.exec(`
    CREATE TABLE IF NOT EXISTS wotd(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wotd TEXT UNIQUE,
        definition TEXT,
        day TEXT
    )
`)
export default db
