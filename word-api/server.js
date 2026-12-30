import express from 'express'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const hash = (word) => createHash('sha256').update(word).digest('hex')
// a fixed shuffle, so each word gets one turn before any repeats
const words = JSON.parse(readFileSync(new URL('words.json', import.meta.url)))
    .sort((a, b) => hash(a.word).localeCompare(hash(b.word)))

const app = express()

app.get('/api/word', (req, res) => {
    const date = req.query.date ?? new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' })
    const dayNumber = Math.floor(Date.parse(date) / 86_400_000)
    if(Number.isNaN(dayNumber)) return res.status(400).json({ error: 'Use date=YYYY-MM-DD' })

    res.json({ ...words[dayNumber % words.length], source: 'Wiktionary (CC BY-SA 4.0)' })
})

app.get('/api/words', (req, res) => res.json(words.map((entry) => entry.word)))

const port = process.env.PORT || 3001
app.listen(port, () => console.log(`Word API on port ${port} with ${words.length} words`))
