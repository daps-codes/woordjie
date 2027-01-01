import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { server_url } from '../js/config.js'

const classes = ['miss', 'near', 'hit']

function History(){
    const [games, setGames] = useState(null)
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        fetch(`${server_url}/profile/history`, { headers: { 'Authorization': localStorage.getItem('token') ?? '' } })
            .then((response) => {
                if(!response.ok) throw new Error(response.status)
                return response.json()
            })
            .then(setGames)
            .catch(() => setMessage("Couldn't load your results."))
    }, [])

    return (
        <main className="history">
            <Link to="/">Home</Link>
            <h1>Past results</h1>
            {!games && <p>{message}</p>}
            {games?.length === 0 && <p>No results yet. Play today's word to start your history.</p>}
            {games?.map((game) => (
                <article key={game.day}>
                    <div>
                        <strong>{game.word}</strong>
                        <p>{game.day}</p>
                        <p>{game.won ? `Won in ${game.rounds}/6` : 'Not solved'}</p>
                    </div>
                    {game.pattern && (
                        <div className="mini" role="img" aria-label={`${game.rounds} guesses`}>
                            {game.pattern.split(',').map((row, i) => (
                                <div key={i}>{[...row].map((n, j) => <i key={j} className={classes[n]} />)}</div>
                            ))}
                        </div>
                    )}
                </article>
            ))}
        </main>
    )
}

export default History
