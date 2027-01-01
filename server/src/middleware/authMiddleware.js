import jwt from 'jsonwebtoken'
import { get } from '../db.js'

const publicPaths = ['/word', '/hint']

function authMiddleware(req, res, next){
    if(publicPaths.includes(req.path) || req.path.startsWith('/check/')){
        return next();
    }
    const token = req.headers['authorization']

    if(!token){
        return res.status(401).json({message: "No token provided"})
    }

    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if(err){
            return res.status(401).json({message: "Invalid token"})
        }

        const user = await get(`SELECT isDeleted FROM users WHERE id = ?`, decoded.id).catch(() => null)
        if(!user || user.isDeleted){
            return res.status(401).json({message: "Account unavailable"})
        }

        req.userId = decoded.id
        next()
    })
}

export default authMiddleware
