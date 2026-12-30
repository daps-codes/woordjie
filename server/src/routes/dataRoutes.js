import express from "express"
import { getWord, isValidWord } from '../js/word.js'
import db from "../db.js";
import { day, currentStreak } from '../js/streak.js'
const router = express.Router()

// Today's word and definition, asking the word API only if none is saved
async function todaysWord(){
    const select = db.prepare(`SELECT wotd AS word, definition FROM wotd WHERE day = ?`)
    const saved = select.get(day())
    if(saved) return saved

    const { word, definition } = await getWord(day())
    db.prepare(`INSERT OR REPLACE INTO wotd(wotd, definition, day) VALUES(?,?,?)`).run(word, definition, day())
    return { word, definition }
}

// Gets the word of the day
router.get('/word', async (req, res) => {
    try{
        res.json(await todaysWord())
    }catch(error){
        console.error(error.message)
        res.status(503).json({ message: "Word unavailable" })
    }
})

// Is this guess a real word?
router.get('/check/:guess', async (req, res) => {
    res.json({ valid: await isValidWord(req.params.guess) })
})

// Update a user's streak (only the first result of each day counts)
router.put('/update-streak', (req, res) => {
    const won = req.body.won === true || req.body.won === 'true'
    const row = db.prepare(`SELECT * FROM streaks WHERE user_id = ?`).get(req.userId)

    if(row.last_played_day === day()){
        return res.json({ streak: currentStreak(row) })
    }

    const streak = won ? currentStreak(row) + 1 : 0
    const lastCorrect = won ? day() : row.last_correct_day

    db.prepare(`UPDATE streaks SET streak = ?, last_correct_day = ?, last_played_day = ? WHERE user_id = ?`)
        .run(streak, lastCorrect, day(), req.userId)

    res.json({ streak })
})
export default router
