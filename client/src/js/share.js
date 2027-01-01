const squares = { 'var(--green)': '🟩', 'var(--gold)': '🟨' }

// A spoiler-free summary of the game
export function shareText({ won, rounds, date }){
    const grid = Array.from({ length: rounds }, (_, i) =>
        (JSON.parse(localStorage.getItem(`Outcome-${i}`)) ?? []).map((c) => squares[c] ?? '⬛').join(''))
    return [`Woordjie ${date} ${won ? rounds : 'X'}/6`, '', ...grid, '', window.location.origin].join('\n')
}
