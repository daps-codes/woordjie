import { createRequire } from 'node:module'

const api = process.env.WORD_API_URL || 'http://localhost:3001'
const english = createRequire(import.meta.url)('an-array-of-english-words')
const valid = new Set(english.filter((word) => word.length === 6).map((word) => word.toUpperCase()))
let loaded = false

async function getJson(path){
    const response = await fetch(`${api}${path}`)
    if(!response.ok) throw new Error(`Word API status: ${response.status}`)
    return response.json()
}

// { word, definition } for the given date
export const getWord = (date) => getJson(`/api/word?date=${date}`)

// English words, plus everything the word API knows
export async function isValidWord(word){
    if(!loaded){
        try{
            for(const entry of await getJson('/api/words')) valid.add(entry)
            loaded = true
        }catch(error){
            console.error(error.message)
        }
    }
    return valid.has(word.toUpperCase())
}
