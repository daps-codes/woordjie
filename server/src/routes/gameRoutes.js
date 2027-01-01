import express from 'express'
import jwt from 'jsonwebtoken'
import { get, run } from '../db.js'
import { day } from '../js/streak.js'

const router = express.Router()

// the logged-in user, or the browser's random guest ID
function identify(req){
    try{
        const { id } = jwt.verify(req.headers.authorization, process.env.JWT_SECRET)
        return { player: `u:${id}`, guest: 0 }
    }catch{
        const id = req.body?.guestId
        return /^[0-9a-f-]{36}$/.test(id) ? { player: `g:${id}`, guest: 1 } : null
    }
}

router.post('/', async (req, res) => {
    const who = identify(req)
    const { won, rounds, hinted } = req.body ?? {}
    if(!who || typeof won !== 'boolean' || !Number.isInteger(rounds) || rounds < 1 || rounds > 6){
        return res.sendStatus(400)
    }

    const today = await get(`SELECT wotd FROM wotd WHERE day = ?`, day())
    if(!today) return res.sendStatus(409)

    const pattern = /^[012]{6}(,[012]{6}){0,5}$/.test(req.body.pattern) ? req.body.pattern : null

    await run(`INSERT OR IGNORE INTO games(day, player, guest, word, won, rounds, hinted, pattern) VALUES(?,?,?,?,?,?,?,?)`,
        day(), who.player, who.guest, today.wotd, Number(won), rounds, Number(hinted === true), pattern)
    res.sendStatus(204)
})

export default router
