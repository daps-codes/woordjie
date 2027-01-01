import express from "express"
import { getWord, isValidWord } from '../js/word.js'
import { get, run } from "../db.js";
import { getHint } from '../js/hint.js'
import { day, currentStreak } from '../js/streak.js'
const router = express.Router()

// Today's word and definition, asking the word API only if none is saved
async function todaysWord(){
    const saved = await get(`SELECT wotd AS word, definition FROM wotd WHERE day = ?`, day())
    if(saved) return saved

    const { word, definition } = await getWord(day())
    await run(`INSERT OR REPLACE INTO wotd(wotd, definition, day) VALUES(?,?,?)`, word, definition, day())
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

// A nudge for today's word
router.get('/hint', async (req, res) => {
    try{
        const { word, definition } = await todaysWord()
        res.json({ hint: await getHint(word, definition) })
    }catch(error){
        console.error(error.message)
        res.status(503).json({ message: "Hint unavailable" })
    }
})

// Is this guess a real word?
router.get('/check/:guess', async (req, res) => {
    res.json({ valid: await isValidWord(req.params.guess) })
})

// Update a user's streak (only the first result of each day counts)
router.put('/update-streak', async (req, res) => {
    const won = req.body.won === true || req.body.won === 'true'
    const row = await get(`SELECT * FROM streaks WHERE user_id = ?`, req.userId)
    if(!row) return res.sendStatus(401) // account no longer exists

    if(row.last_played_day === day()){
        return res.json({ streak: currentStreak(row) })
    }

    const streak = won ? currentStreak(row) + 1 : 0
    const lastCorrect = won ? day() : row.last_correct_day

    await run(`UPDATE streaks SET streak = ?, last_correct_day = ?, last_played_day = ? WHERE user_id = ?`,
        streak, lastCorrect, day(), req.userId)

    res.json({ streak })
})
export default router
