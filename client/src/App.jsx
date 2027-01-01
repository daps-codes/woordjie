import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './auth/auth.js'
import { today } from './js/streak.js'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Brand from './components/Brand.jsx'
import ShareButton from './components/ShareButton.jsx'


function App(){
    const { token, user, logout, refreshUser } = useAuth();

    // only show a result from today
    const played = localStorage.getItem('playedDay') === today()
    const round = Number(localStorage.getItem('round'))
    const wotd = localStorage.getItem('wotd')
    const rows = played
        ? Array.from({ length: round }, (_, i) => JSON.parse(localStorage.getItem(`Outcome-${i}`)) ?? [])
        : []

    // pick up any change to the streak
    useEffect(() => { refreshUser() }, [refreshUser])

    if(token && !user) return <p>Loading...</p>

    return (
        <div id="homepage" >

            {!token && <div className='container'>
            <Brand />
            <p>Lekker letters, one South African word a day.</p>
            <p>The rules are simple. Guess the 6 letter South African word of the day. You have six guesses. After each round, each letter of your guess is assigned a colour:
            </p>
            <ul>
                <li>Grey: not in the word</li>
                <li>Blue: in the word, wrong spot</li>
                <li>Gold: in the word, right spot</li>
            </ul>
            <p>If you correctly guess the word, all letters will be green and you win.</p>
            <button className="button">
                <Link to="/begin">Continue</Link>
            </button>
            <p><Link to="/login">Log In</Link> · <Link to="/privacy">Privacy</Link></p>
            </div>}

            {token &&
                <div id ="loggedIn">
                    <Navbar user={user} onLogout={logout} />

                    <div id='body'>
                        {played ? <>
                            <p>Today's Result</p>
                            <div id='result-grid'>
                                {rows.map((row, i) => (
                                    <div key={i} style={{ display: 'flex', gap: 4 }}>
                                        {row.map((colour, j) => <div key={j} style={{ backgroundColor: colour, width: '1rem', height: '1rem' }}></div>)}
                                    </div>
                                ))}
                            </div>
                            <p>{`Score: ${round}/6`}</p>
                            <p>Word Of The Day is</p>
                            <p>{wotd}</p>
                            <ShareButton won={localStorage.getItem('won') === 'true'} rounds={round} date={today()} />
                        </> : <>
                            <p>You haven't played today.</p>
                            <Link to="/game">Play today's word</Link>
                        </>}
                    </div>
                </div>
            }
        </div>
    )
}

export default App
