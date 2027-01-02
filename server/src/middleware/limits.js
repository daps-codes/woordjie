import { rateLimit } from 'express-rate-limit'

const limit = (minutes, max, message, extra = {}) => rateLimit({
    windowMs: minutes * 60_000, limit: max, message: { message },
    standardHeaders: 'draft-8', legacyHeaders: false, ...extra
})

// only failed attempts count towards the login limit
export const loginLimit = limit(15, 10, 'Too many attempts. Try again in 15 minutes.', { skipSuccessfulRequests: true })
export const registerLimit = limit(60, 5, 'Too many sign-ups from this network. Try again later.')
export const gameLimit = limit(15, 60, 'Too many requests.')
export const generalLimit = limit(15, 600, 'Too many requests. Slow down a little.')
export const feedbackLimit = limit(60, 5, 'Too much feedback at once. Try again later.')
