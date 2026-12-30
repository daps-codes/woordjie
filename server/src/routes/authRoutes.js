import express from "express";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()

const text = (value) => typeof value === 'string' ? value.trim() : ''
const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '24h' })

router.post('/register', (req, res) =>{
    const name = text(req.body?.name)
    const email = text(req.body?.email)
    const password = typeof req.body?.password === 'string' ? req.body.password : ''

    if(!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8){
        return res.status(400).json({ message: "Enter a name, a valid email and a password of at least 8 characters." })
    }

    try{
        const insertUser = db.prepare(`INSERT INTO users(name, email, password, date_joined) VALUES(?,?,?,?)`)
        const result = insertUser.run(name, email, bcrypt.hashSync(password, 10), new Date().toLocaleDateString('en-GB'))
        const userID = Number(result.lastInsertRowid)

        // Set default streak (0)
        db.prepare(`INSERT INTO streaks(user_id) VALUES(?)`).run(userID)

        res.json({ token: createToken(userID) })
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

router.post('/login', (req, res) =>{
    const email = text(req.body?.email)
    const password = typeof req.body?.password === 'string' ? req.body.password : ''

    try{
        //Gets a user that has the matching email and hasn't been deleted
        const user = db.prepare(`SELECT * FROM users WHERE email = ? AND isDeleted = 0`).get(email)

        if(!user){
            return res.status(404).send({message: "User not found."})
        }
        if(!bcrypt.compareSync(password, user.password)){
            return res.status(401).send({message: "Invalid password."})
        }

        res.json({ token: createToken(user.id) })
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router
