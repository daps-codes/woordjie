// Collects six-letter South African words and definitions from Wiktionary into words.json
import { readFileSync, writeFileSync } from 'node:fs'

// Wikimedia asks for a User-Agent with a way to contact you
const headers = { 'User-Agent': process.env.USER_AGENT || 'sa-wordle/1.0 (add your email or repo URL)' }
const isWord = (w) => /^[a-z]{6}$/.test(w) // lowercase only, which skips names
const offensive = /offensive|derogatory|slur|vulgar|pejorative/i
const pause = () => new Promise((r) => setTimeout(r, 250))
const plain = (html) => html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
const here = (file) => new URL(file, import.meta.url)

async function getJson(url){
    const response = await fetch(url, { headers })
    if(!response.ok) throw new Error(`${response.status} for ${url}`)
    return response.json()
}

async function categoryWords(){
    const words = []
    let next = {}
    do{
        const query = new URLSearchParams({ action: 'query', list: 'categorymembers', format: 'json',
            cmtitle: 'Category:South African English', cmlimit: '500', cmnamespace: '0', ...next })
        const data = await getJson(`https://en.wiktionary.org/w/api.php?${query}`)
        words.push(...data.query.categorymembers.map((m) => m.title))
        next = data.continue
    }while(next)
    return words.filter(isWord)
}

async function define(word){
    const data = await getJson(`https://en.wiktionary.org/api/rest_v1/page/definition/${word}`)
    const all = (data.en ?? []).flatMap((entry) => entry.definitions.map((d) => plain(d.definition))).filter(Boolean)
    if(all.some((text) => offensive.test(text))) return 'blocked'
    return all.find((text) => text.includes('South Africa')) ?? all[0]
}

// extras.txt: one "word" or "word: definition" per line
const extras = new Map(readFileSync(here('extras.txt'), 'utf8').split('\n')
    .map((line) => line.split(':'))
    .map(([word, ...rest]) => [word.trim().toLowerCase(), rest.join(':').trim()])
    .filter(([word]) => isWord(word)))
const blocked = new Set(readFileSync(here('blocklist.txt'), 'utf8').split(/\s+/))

const candidates = [...new Set([...await categoryWords(), ...extras.keys()])].filter((w) => !blocked.has(w))
console.log(`Looking up ${candidates.length} words...`)

const results = []
for(const word of candidates){
    let definition = extras.get(word)
    if(!definition){
        try{ definition = await define(word) }
        catch(error){ console.warn(error.message) }
        await pause()
    }
    if(definition && definition !== 'blocked') results.push({ word: word.toUpperCase(), definition })
}

writeFileSync(here('words.json'), JSON.stringify(results, null, 2))
console.log(`Saved ${results.length} words to words.json. Read through them before using.`)
