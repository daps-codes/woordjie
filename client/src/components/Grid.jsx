import { useState, useEffect } from 'react'
import Row from './Row.jsx'
import Keyboard from './Keyboard.jsx'
import { scoreGuess } from '../js/score.js'
import { loadGuesses, saveGuess } from '../js/progress.js'

const names = { green: 'green', yellow: 'gold', gray: 'gray' }
const rank = { gray: 1, gold: 2, green: 3 }

function Grid({ height, width, wotd, onRoundEnd }){
    // carry on from where the player left off
    const [guesses, setGuesses] = useState(() => loadGuesses(wotd))
    const [current, setCurrent] = useState('')
    const [message, setMessage] = useState('')

    const scores = guesses.map((guess) => scoreGuess(guess, wotd).map((name) => names[name]))
    const won = guesses.includes(wotd)
    const over = won || guesses.length === height

    // best result so far for each letter, to colour the keyboard
    const keyStates = {}
    guesses.forEach((guess, i) => [...guess].forEach((letter, j) => {
        const score = scores[i][j]
        if(rank[score] > (rank[keyStates[letter]] ?? 0)) keyStates[letter] = score
    }))

    const press = (key) => {
        if(over) return
        setMessage('')

        if(key === 'Enter'){
            if(current.length < width) return setMessage('Not enough letters')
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
        if(over) onRoundEnd(true, won, guesses.length)
    }, [guesses])

    return (
        <>
            <div className="board">
                {Array.from({ length: height }, (_, i) => (
                    <Row key={i} width={width}
                        letters={guesses[i] ?? (i === guesses.length ? current : '')}
                        scores={scores[i]} />
                ))}
            </div>
            <p className="message" role="status">{message}</p>
            <Keyboard states={keyStates} onKey={press} />
        </>
    )
}

export default Grid
