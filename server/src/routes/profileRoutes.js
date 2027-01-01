import express from 'express';
import bcrypt from 'bcryptjs'
import { get, all, run } from '../db.js';
import { usernameRule, usernameHelp, usernameTaken, deleteAccount } from '../js/accounts.js'
import { v2 as cloudinary } from 'cloudinary'
import { day, currentStreak } from '../js/streak.js'

const router = express.Router()

cloudinary.config({
    cloud_name: process.env.cloudinary_cloud_name,
    api_key: process.env.cloudinary_api_key,
    api_secret: process.env.cloudinary_api_secret
})



// get user data
router.get('/', async (req, res) => {
    const user = await get(`SELECT * FROM users WHERE id = ?`, req.userId)
    if(!user) return res.status(401).json({message: "User not found"})

    delete user.password
    const row = await get(`SELECT * FROM streaks WHERE user_id = ?`, req.userId)
    res.json({ ...user, streak: currentStreak(row), playedToday: row.last_played_day === day() })
})

// past results, newest first
router.get('/history', async (req, res) => {
    res.json(await all(`SELECT day, word, won, rounds, pattern FROM games WHERE player = ? ORDER BY day DESC LIMIT 100`,
        `u:${req.userId}`))
})

// update a user profile
router.put('/', async (req, res) => {
    try{
        const { name, email, pp_url } = req.body

        // older accounts keep their name until they change it
        const current = await get(`SELECT name FROM users WHERE id = ?`, req.userId)
        if(name !== current.name){
            if(!usernameRule.test(name)) return res.status(400).json({ message: usernameHelp })
            if(await usernameTaken(name, req.userId)) return res.status(409).json({ message: "That username is taken." })
        }

        // Only upload when a new picture was chosen
        const picture = pp_url ? (await cloudinary.uploader.upload(pp_url)).secure_url : null

        await run(`UPDATE users SET name = ?, email = ?, profile_pic_url = COALESCE(?, profile_pic_url) WHERE id = ?`,
            name, email, picture, req.userId)
        res.json({message: "Profile updated."})
    }catch(error){
        console.error(error)
        res.status(500).json({error: 'Profile update failed'})
    }
})

// Permanently delete the logged-in user's account, after checking their password
router.delete('/', async (req, res) => {
    const user = await get(`SELECT password, profile_pic_url FROM users WHERE id = ?`, req.userId)
    if(!user) return res.sendStatus(401)
    if(!bcrypt.compareSync(String(req.body?.password ?? ''), user.password)) return res.sendStatus(403)

    await deleteAccount(req.userId)
    res.json({ message: "Account deleted." })
})

export default router
