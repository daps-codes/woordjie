import express from 'express';
import db from '../db.js';
import { v2 as cloudinary } from 'cloudinary'
import { day, currentStreak } from '../js/streak.js'

const router = express.Router()

cloudinary.config({
    cloud_name: process.env.cloudinary_cloud_name,
    api_key: process.env.cloudinary_api_key,
    api_secret: process.env.cloudinary_api_secret
})



// get user data
router.get('/', (req, res) => {
    const getData = db.prepare(`SELECT * FROM users where id = ?`);
    const userID = req.userId;
    const userData = getData.get(userID);

    // e.g. a token from before the in-memory database was reset
    if(!userData){
        return res.status(401).json({message: "User not found"})
    }
    
    // removes password field before sending to front end
    delete userData.password
    
    //adds streak field
    const row = db.prepare(`SELECT * FROM streaks WHERE user_id = ?`).get(userID)
    userData.streak = currentStreak(row);
    userData.playedToday = row.last_played_day === day();

    //send profile data
    res.json(userData)
})


// update a user profile
router.put('/', async (req,res)=>{
    try{
        const { name, email, pp_url } = req.body

        // Only upload when a new picture was chosen
        const picture = pp_url ? (await cloudinary.uploader.upload(pp_url)).secure_url : null

        db.prepare(`UPDATE users SET name = ?, email = ?, profile_pic_url = COALESCE(?, profile_pic_url) WHERE id = ?`)
            .run(name, email, picture, req.userId)

        res.json({message: "Profile updated."})
    }catch(error){
        console.error(error)
        res.status(500).json({error: 'Profile update failed'})
    }
})

//"Delete" the logged-in user's own profile
router.put('/delete',(req, res)=>{
    db.prepare(`UPDATE users SET isDeleted = 1 WHERE id = ?`).run(req.userId)
    res.json({message: "Profile deleted."})
})

export default router
