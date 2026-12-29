import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { today } from './js/streak.js'
import './App.css'

const server_url = "http://localhost:3000"
const default_pic = 'https://qph.cf2.quoracdn.net/main-qimg-f32f85d21d59a5540948c3bfbce52e68'

function App(){
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));

    // only show a result from today
    const played = localStorage.getItem('playedDay') === today()
    const round = Number(localStorage.getItem('round'))
    const wotd = localStorage.getItem('wotd')
    const rows = played
        ? Array.from({ length: round }, (_, i) => JSON.parse(localStorage.getItem(`Outcome-${i}`)) ?? [])
        : []

    // refresh the streak and profile details
    useEffect(()=>{
        const token = localStorage.getItem('token')
        if(!token) return

        fetch(`${server_url}/profile`, { headers: { 'Authorization': token } })
            .then((response) => {
                if(response.status === 401) logOut()
                return response.ok ? response.json() : null
            })
            .then((result) => {
                if(!result) return
                localStorage.setItem('user', JSON.stringify(result))
                setUser(result)
            })
            .catch((error) => console.error(error))
    }, [])

    function logOut(){
        localStorage.clear()
        setUser(null)
    }

    return (
        <div id="homepage" >

            {!user && <div className='container'>
            <h1>Welcome to Wordle!</h1>
            <p>The rules are simple. Guess the 5 letter word of the day. You have six guesses. After each round, each letter of your guess is assigned a colour:
            </p>
            <ul>
                <li>Grey: not in the word</li>
                <li>Yellow: in the word, wrong spot</li>
                <li>Green: in the word, right spot.</li>
            </ul>
            <p>If you correctly guess the word, all letters will be green and you win.</p>
            <button className="button">
                <Link to="/begin">Continue</Link>
            </button>
            <p><Link to="/login">Log In</Link></p>
            </div>}

            {user &&
                <div id ="loggedIn">
                    <div id="navbar">
                        <div className='left'>
                            <h1>Wordle</h1>
                        </div>

                        <div className='right'>
                            <p>{user.name}</p>
                            <Link to={'/profile'}><img className='profile-picture' src={user.profile_pic_url || default_pic} alt="Profile"></img></Link>
                            <p>{`🔥 ${user.streak}`}</p>
                            <button type="button" onClick={logOut}>Log Out</button>
                        </div>
                    </div>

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
