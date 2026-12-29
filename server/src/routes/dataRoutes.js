import express from "express"
import getWord from '../js/word.js'
import db from "../db.js";
import cron from 'node-cron'
import { day, currentStreak } from '../js/streak.js'
const router = express.Router()

let wordOfTheDay = "";

// Loads today's word, fetching a new one only if there isn't one saved
async function retrieveWord(){
    const saved = db.prepare(`SELECT wotd FROM wotd WHERE day = ?`).get(day());
    if(saved){
        wordOfTheDay = saved.wotd;
        return;
    }

    // a few attempts, in case of a repeat word or a failed request
    for(let attempt = 0; attempt < 5; attempt++){
        const word = await getWord();
        if(!word || db.prepare(`SELECT wotd FROM wotd WHERE wotd = ?`).get(word)) continue;

        db.prepare(`INSERT INTO wotd(wotd, day) VALUES(?,?)`).run(word, day());
        wordOfTheDay = word;
        return;
    }
    wordOfTheDay = "";
    console.error("Could not get a word of the day");
}

// Runs every 24 hours at midnight (00:00)
cron.schedule('0 0 * * *', () => {
    retrieveWord()
})

retrieveWord();

// Gets the word of the day 
router.get('/word', (req, res) =>{
    res.json({ word: wordOfTheDay });
    console.log("Request handled");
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
