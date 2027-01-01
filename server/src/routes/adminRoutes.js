import express from 'express'
import { get, all } from '../db.js'
import { day } from '../js/streak.js'

const router = express.Router()
// date_joined is stored as dd/mm/yyyy
const joined = `substr(date_joined,7,4) || '-' || substr(date_joined,4,2) || '-' || substr(date_joined,1,2)`

// totals only, never individual people
router.get('/stats', async (req, res) => {
    const since = day(-13)
    const [accounts, totals, players, signups, distribution, words] = await Promise.all([
        get(`SELECT COUNT(*) AS count FROM users WHERE isDeleted = 0`),
        get(`SELECT COUNT(*) AS games, COALESCE(SUM(won),0) AS wins, COALESCE(SUM(hinted),0) AS hinted,
            COALESCE(SUM(won AND hinted),0) AS hintedWins FROM games`),
        all(`SELECT day, COUNT(*) AS players, SUM(guest) AS guests FROM games WHERE day >= ? GROUP BY day`, since),
        all(`SELECT ${joined} AS day, COUNT(*) AS count FROM users WHERE ${joined} >= ? GROUP BY 1`, since),
        all(`SELECT CASE WHEN won THEN rounds ELSE 'X' END AS result, COUNT(*) AS count FROM games GROUP BY 1`),
        all(`SELECT word, COUNT(*) AS games, ROUND(100.0 * SUM(won) / COUNT(*)) AS winRate
            FROM games GROUP BY word ORDER BY winRate, games DESC`)
    ])

    const daily = Array.from({ length: 14 }, (_, i) => {
        const date = day(-i)
        const row = players.find((p) => p.day === date)
        return { day: date, players: row?.players ?? 0, guests: row?.guests ?? 0,
            signups: signups.find((s) => s.day === date)?.count ?? 0 }
    })

    res.json({ accounts: accounts.count, ...totals, daily, distribution, words })
})

export default router
