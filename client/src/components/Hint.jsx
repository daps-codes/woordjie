import { useState, useEffect } from 'react'
import { server_url } from '../js/config.js'
import { today } from '../js/streak.js'

const DURATION = 30_000

// the hint already shown for this game, if any
const load = (word) => {
    const saved = JSON.parse(localStorage.getItem('hint'))
    return saved?.day === today() && saved.word === word ? saved : null
}

function Hint({ word }){
    const [hint, setHint] = useState(() => load(word))
    const [now, setNow] = useState(Date.now)

    useEffect(() => {
        if(load(word)) return
        let cancelled = false

        fetch(`${server_url}/data/hint`)
            .then((response) => response.ok ? response.json() : null)
            .then((result) => {
                if(cancelled || !result) return
                // saved with its end time, so a refresh doesn't restart the clock
                const next = { day: today(), word, text: result.hint, expires: Date.now() + DURATION }
                localStorage.setItem('hint', JSON.stringify(next))
                setNow(Date.now())
                setHint(next)
            })
            .catch((error) => console.error(error))

        return () => { cancelled = true }
    }, [word])

    useEffect(() => {
        if(!hint) return
        const timer = setInterval(() => setNow(Date.now()), 250)
        return () => clearInterval(timer)
    }, [hint])

    const seconds = hint ? Math.ceil((hint.expires - now) / 1000) : 0
    if(seconds <= 0) return null

    return (
        <aside className="hint">
            <p role="status"><strong>Hint:</strong> {hint.text}</p>
            <span aria-label={`${seconds} seconds left`}>{seconds}s</span>
            <progress max={DURATION / 1000} value={seconds} aria-hidden="true" />
        </aside>
    )
}

export default Hint
