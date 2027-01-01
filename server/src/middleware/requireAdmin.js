import { get } from '../db.js'

// runs after authMiddleware, and checks the database on every request
export default async function requireAdmin(req, res, next){
    const user = await get(`SELECT is_admin FROM users WHERE id = ? AND isDeleted = 0`, req.userId)
    if(!user?.is_admin) return res.status(403).json({ message: 'Admins only' })
    next()
}
