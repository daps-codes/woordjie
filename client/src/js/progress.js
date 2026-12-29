import { today } from './streak.js'

// Guesses already made today for this word
export function loadGuesses(word){
    const saved = JSON.parse(localStorage.getItem('progress'))
    return saved && saved.day === today() && saved.word === word ? saved.guesses : []
}

export function saveGuess(word, guess){
    const guesses = [...loadGuesses(word), guess]
    localStorage.setItem('progress', JSON.stringify({ day: today(), word, guesses }))
}
