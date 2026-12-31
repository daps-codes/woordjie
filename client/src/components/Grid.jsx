import { useState, useEffect } from 'react'
import Row from './Row.jsx'
import Keyboard from './Keyboard.jsx'
import Hint from './Hint.jsx'
import { checkWord } from '../js/check.js'
import { scoreGuess } from '../js/score.js'
import { loadGuesses, saveGuess } from '../js/progress.js'

const names = { green: 'green', yellow: 'gold', gray: 'gray' }
const FLIP = 250 // delay between tiles, ms
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const rank = { gray: 1, gold: 2, green: 3 }

function Grid({ height, width, wotd, onRoundEnd }){
    // carry on from where the player left off
    const [guesses, setGuesses] = useState(() => loadGuesses(wotd))
    const [current, setCurrent] = useState('')
    const [message, setMessage] = useState('')
    const [revealing, setRevealing] = useState(null) // row that is flipping
    const [shake, setShake] = useState(false)
    const [checking, setChecking] = useState(false)

    const scores = guesses.map((guess) => scoreGuess(guess, wotd).map((name) => names[name]))
    const won = guesses.includes(wotd)
    const over = won || guesses.length === height

    // best result so far for each letter, to colour the keyboard
    const keyStates = {}
    guesses.slice(0, revealing ?? guesses.length).forEach((guess, i) => [...guess].forEach((letter, j) => {
        const score = scores[i][j]
        if(rank[score] > (rank[keyStates[letter]] ?? 0)) keyStates[letter] = score
    }))

    const reject = (text) => {
        setShake(true)
        setTimeout(() => setShake(false), 500)
        setMessage(text)
    }

    // a nudge when only the final guess is left
    const lastChance = guesses.length === height - 1 && !over && revealing === null

    const press = async (key) => {
        if(over || revealing !== null || checking) return
        setMessage('')

        if(key === 'Enter'){
            if(current.length < width){
                return reject('Not enough letters')
            }
            setChecking(true)
            const valid = await checkWord(current)
            setChecking(false)
            if(valid === null) return setMessage("Couldn't check that word. Try again.")
            if(!valid) return reject('Not in the word list')
            setRevealing(guesses.length)
            setTimeout(() => setRevealing(null), calm() ? 0 : width * FLIP + 500)
            saveGuess(wotd, current)
            setGuesses([...guesses, current])
            setCurrent('')
        }else if(key === 'Backspace'){
            setCurrent((word) => word.slice(0, -1))
        }else if(/^[A-Z]$/.test(key)){
            setCurrent((word) => word.length < width ? word + key : word)
        }
    }

    // physical keyboard
    useEffect(() => {
        const handleKey = (event) => {
            if(event.ctrlKey || event.metaKey || event.altKey) return
            // a focused button already handles Enter itself
            if(event.key === 'Enter' && event.target.closest?.('button, a')) return
            press(event.key.length === 1 ? event.key.toUpperCase() : event.key)
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    })

    // Result and home pages read these, so they are written before the round ends
    useEffect(() => {
        scores.forEach((row, i) => {
            localStorage.setItem(`Outcome-${i}`, JSON.stringify(row.map((score) => `var(--${score})`)))
        })
    }, [guesses])

    // leave a moment to see the last row before moving on
    useEffect(() => {
        if(!over || revealing !== null) return
        const timer = setTimeout(() => onRoundEnd(true, won, guesses.length), 1200)
        return () => clearTimeout(timer)
    }, [over, revealing])

    return (
        <>
            {lastChance && <Hint word={wotd} />}
            <div className="board">
                {Array.from({ length: height }, (_, i) => (
                    <Row key={i} width={width}
                        letters={guesses[i] ?? (i === guesses.length ? current : '')}
                        scores={scores[i]} flip={i === revealing ? FLIP : 0}
                        className={shake && i === guesses.length ? 'shake'
                            : won && revealing === null && i === guesses.length - 1 ? 'bounce' : ''} />
                ))}
            </div>
            <p className="message" role="status">{message}</p>
            <Keyboard states={keyStates} onKey={press} />
        </>
    )
}

export default Grid
