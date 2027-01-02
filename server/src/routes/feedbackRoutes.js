import express from 'express'
import jwt from 'jsonwebtoken'
import { run } from '../db.js'
import { day } from '../js/streak.js'

const router = express.Router()
const categories = ['Bug', 'Word suggestion', 'Other']

// guests can send feedback too, so a login is optional
function userId(req){
    try{
        return jwt.verify(req.headers.authorization, process.env.JWT_SECRET).id
    }catch{
        return null
    }
}

router.post('/', async (req, res) => {
    const { category, rating } = req.body ?? {}
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : ''

    if(!categories.includes(category) || !message || message.length > 500){
        return res.status(400).json({ message: "Write a message of up to 500 characters." })
    }
    const stars = Number.isInteger(rating) && rating >= 1 && rating <= 5 ? rating : null

    await run(`INSERT INTO feedback(created, user_id, category, rating, message) VALUES(?,?,?,?,?)`,
        day(), userId(req), category, stars, message)
    res.sendStatus(204)
})

export default router
