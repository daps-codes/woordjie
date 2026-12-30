import express from 'express';
import { get, run } from '../db.js';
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

// update a user profile
router.put('/', async (req, res) => {
    try{
        const { name, email, pp_url } = req.body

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

//"Delete" the logged-in user's own profile
router.put('/delete', async (req, res) => {
    await run(`UPDATE users SET isDeleted = 1 WHERE id = ?`, req.userId)
    res.json({message: "Profile deleted."})
})

export default router
