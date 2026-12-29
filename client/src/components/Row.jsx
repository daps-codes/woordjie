const labels = { green: 'correct', gold: 'wrong spot', gray: 'not in word' }

function Row({ width, letters, scores }){
    return (
        <div className="row">
            {Array.from({ length: width }, (_, i) => {
                const letter = letters[i] ?? ''
                const score = scores?.[i]
                const state = score ?? (letter ? 'filled' : '')
                return (
                    <div key={i} className={`tile ${state}`} role="img"
                        aria-label={letter ? `${letter} ${labels[score] ?? ''}` : 'empty'}>
                        {letter}
                    </div>
                )
            })}
        </div>
    )
}

export default Row
