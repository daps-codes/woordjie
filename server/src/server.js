import cors from 'cors'
import express from 'express'
import authRoutes from './routes/authRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import dataRoutes from './routes/dataRoutes.js'
import gameRoutes from './routes/gameRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import requireAdmin from './middleware/requireAdmin.js'
import { loginLimit, registerLimit, gameLimit, generalLimit, feedbackLimit } from './middleware/limits.js'
import feedbackRoutes from './routes/feedbackRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

if(!process.env.JWT_SECRET){
    throw new Error('JWT_SECRET is missing. Add it to server/.env')
}

const app = express()
const PORT = process.env.PORT || 3000
const origins = (process.env.CLIENT_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173').split(',')

// Render sits in front of the app, so take the visitor's address from its proxy
app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1))

// Middleware
app.use(cors({ origin: origins }))
app.use(express.json({limit: '10mb'}))

// Routes
app.use(generalLimit)
app.use('/auth/login', loginLimit)
app.use('/auth/register', registerLimit)
app.use('/auth', authRoutes)
app.use('/games', gameLimit, gameRoutes)
app.use('/feedback', feedbackLimit, feedbackRoutes)
app.use('/admin', authMiddleware, requireAdmin, adminRoutes)
app.use('/profile', authMiddleware, profileRoutes)
app.use('/data', authMiddleware, dataRoutes)

app.listen(PORT, () => {
    console.log(`Server is up on port ${PORT}`);
})
