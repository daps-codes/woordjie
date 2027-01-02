import express from 'express'
import { get, all, run } from '../db.js'
import { deleteAccount } from '../js/accounts.js'
import { day } from '../js/streak.js'

const router = express.Router()
// date_joined is stored as dd/mm/yyyy
const joined = `substr(date_joined,7,4) || '-' || substr(date_joined,4,2) || '-' || substr(date_joined,1,2)`

// game statistics: totals only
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

// account management
router.get('/users', async (req, res) => {
    const search = `%${String(req.query.search ?? '')}%`
    res.json(await all(`SELECT u.id, u.name, u.email, u.date_joined AS joined, u.isDeleted AS suspended,
        u.is_admin AS admin, s.streak FROM users u LEFT JOIN streaks s ON s.user_id = u.id
        WHERE u.name LIKE ? OR u.email LIKE ? ORDER BY u.id DESC LIMIT 100`, search, search))
})

// admins can't be changed here, which also stops you locking yourself out
async function notAdmin(req, res, next){
    const user = await get(`SELECT is_admin FROM users WHERE id = ?`, req.params.id)
    if(!user) return res.sendStatus(404)
    if(user.is_admin) return res.status(403).json({ message: "Admin accounts can't be changed here" })
    next()
}

router.put('/users/:id', notAdmin, async (req, res) => {
    await run(`UPDATE users SET isDeleted = ? WHERE id = ?`, req.body?.suspended ? 1 : 0, req.params.id)
    res.sendStatus(204)
})

router.delete('/users/:id', notAdmin, async (req, res) => {
    await deleteAccount(Number(req.params.id))
    res.sendStatus(204)
})

// beta tester feedback
router.get('/feedback', async (req, res) => {
    res.json(await all(`SELECT f.id, f.created, f.category, f.rating, f.message, u.name FROM feedback f
        LEFT JOIN users u ON u.id = f.user_id ORDER BY f.id DESC LIMIT 200`))
})

router.delete('/feedback/:id', async (req, res) => {
    await run(`DELETE FROM feedback WHERE id = ?`, req.params.id)
    res.sendStatus(204)
})

export default router
