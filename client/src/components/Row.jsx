const labels = { green: 'correct', gold: 'wrong spot', gray: 'not in word' }

function Row({ width, letters, scores, flip, className = '' }){
    return (
        <div className={`row ${className}`}>
            {Array.from({ length: width }, (_, i) => {
                const letter = letters[i] ?? ''
                const score = scores?.[i]
                const state = score ?? (letter ? 'filled' : '')
                return (
                    <div key={i} className={`tile ${state} ${flip ? 'flip' : ''}`}
                        style={{ animationDelay: flip ? `${i * flip}ms` : `${i * 80}ms` }} role="img"
                        aria-label={letter ? `${letter} ${labels[score] ?? ''}` : 'empty'}>
                        {letter}
                    </div>
                )
            })}
        </div>
    )
}

export default Row
