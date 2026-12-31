const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
const cache = new Map() // one Gemini call per word, shared by all players

async function askGemini(word, definition){
    const prompt = `You write very subtle hints for a word game. The player must guess the secret word on their last try.
Secret word: ${word}
Meaning (for your understanding only): ${definition}

Write one vague hint of at most 8 words. Point to a mood, season, place or moment loosely linked to the word, never to what it is or does.
A player should not be able to guess the word from your hint alone. It should only help them narrow down letters they have already found.
Do not define or describe it. Do not name its category, material, use or purpose. Do not use synonyms, words from the meaning, rhymes, letters or parts of the word.

Example for BRAAIS. Too obvious: "Where you grill meat over coals." Good: "Think of a lazy weekend outside."
Reply with the hint only.`

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        signal: AbortSignal.timeout(10_000)
    })
    if(!response.ok) throw new Error(`Gemini status: ${response.status}`)

    const data = await response.json()
    const hint = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim()

    // never pass on a hint that gives the answer away
    const letters = hint?.toUpperCase().replace(/[^A-Z]/g, '')
    const echoed = (definition?.toLowerCase().match(/[a-z]{5,}/g) ?? [])
        .some((term) => !['south', 'african', 'africa', 'which', 'about'].includes(term) && hint?.toLowerCase().includes(term))
    if(!hint || echoed || letters.includes(word.slice(0, 4))) throw new Error('Unusable hint')
    return hint
}

export async function getHint(word, definition){
    if(!cache.has(word)) cache.set(word, askGemini(word, definition))
    try{
        return await cache.get(word)
    }catch(error){
        cache.delete(word) // try again next time
        console.error(error.message)
        return 'Think about everyday South African life.'
    }
}
