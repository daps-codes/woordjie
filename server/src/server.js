import cors from 'cors'
import express from 'express'
import authRoutes from './routes/authRoutes.js'
import profileRoutes from './routes/profileRoutes.js'
import dataRoutes from './routes/dataRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'
import bodyParser from 'body-parser';

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.urlencoded({extended: true}))
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173']
}))
app.use(bodyParser.json({limit: '50mb'}))
app.use(bodyParser.urlencoded({limit: '50mb', extended: true}))


// Routes
app.use('/auth', authRoutes)
app.use('/profile', authMiddleware, profileRoutes)
app.use('/data', authMiddleware, dataRoutes)

app.listen(PORT, () => {
    console.log(`Server is up on port ${PORT}`);
})