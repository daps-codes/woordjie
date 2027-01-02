import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FeedbackList from '../components/FeedbackList.jsx'
import Accounts from '../components/Accounts.jsx'
import { server_url } from '../js/config.js'

const percent = (part, whole) => whole ? `${Math.round(100 * part / whole)}%` : '–'

function Table({ title, head, rows }){
    return (
        <section>
            <h2>{title}</h2>
            <div className="table-scroll">
                <table>
                    <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
                </table>
            </div>
        </section>
    )
}

function Admin(){
    const [stats, setStats] = useState(null)
    const [message, setMessage] = useState('Loading...')

    useEffect(() => {
        fetch(`${server_url}/admin/stats`, { headers: { 'Authorization': localStorage.getItem('token') ?? '' } })
            .then(async (response) => {
                if(response.status === 403) return setMessage("This account doesn't have admin access.")
                if(!response.ok) throw new Error(`Response status: ${response.status}`)
                setStats(await response.json())
            })
            .catch(() => setMessage("Couldn't load the statistics."))
    }, [])

    if(!stats) return <div className="container"><p>{message}</p><Link to="/">Home</Link></div>

    const cards = [
        ['Accounts', stats.accounts],
        ['Games played', stats.games],
        ['Win rate', percent(stats.wins, stats.games)],
        ['Games with a hint', percent(stats.hinted, stats.games)],
        ['Won after a hint', percent(stats.hintedWins, stats.hinted)]
    ]
    const count = (result) => stats.distribution.find((d) => String(d.result) === result)?.count ?? 0

    return (
        <main className="admin">
            <Link to="/">Home</Link>
            <h1>Dashboard</h1>
            <div className="cards">
                {cards.map(([label, value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>

            <Table title="Last 14 days" head={['Date', 'Players', 'Guests', 'Sign-ups']}
                rows={stats.daily.map((d) => [d.day, d.players, d.guests, d.signups])} />

            <section>
                <h2>Guess distribution</h2>
                {['1', '2', '3', '4', '5', '6', 'X'].map((result) => (
                    <div className="bar" key={result}>
                        <span>{result}</span>
                        <progress max={stats.games || 1} value={count(result)} />
                        <span>{count(result)}</span>
                    </div>
                ))}
            </section>

            <Table title="Words, hardest first" head={['Word', 'Games', 'Win rate']}
                rows={stats.words.map((w) => [w.word, w.games, `${w.winRate}%`])} />

            <FeedbackList />
            <Accounts />
        </main>
    )
}

export default Admin
