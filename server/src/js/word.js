import { createRequire } from 'node:module'

const english = createRequire(import.meta.url)('an-array-of-english-words')

// Possible words of the day: South African words and slang. Add your own (6 letters).
export const answers = `
ATCHAR BAKKIE BOETIE BOKKIE DASSIE FYNBOS GATSBY HADEDA HOWZIT INDABA
JOLLER KOPPIE KRAALS KWAITO LAANIE LAPPIE LEKKER MAHEWU MEALIE MIELIE
MOGODU MZANSI PADKOS POTJIE ROBOTS SKOLLY SPRUIT TAKKIE TOPPIE TSOTSI UBUNTU
`.trim().split(/\s+/)

// Accepted guesses: any 6-letter English word, plus the list above
const valid = new Set([
    ...english.filter((word) => word.length === 6).map((word) => word.toUpperCase()),
    ...answers
])

export const isValidWord = (word) => valid.has(word.toUpperCase())
