import { server_url } from '../js/config.js';
import { useState, useEffect } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { getWord } from '../js/word.js';
import { today } from '../js/streak.js';
import Brand from '../components/Brand.jsx';
import Grid from '../components/Grid.jsx';

function Game(){
    const [round, setRound] = useState(1);
    const [word, setWord] = useState('');
    const [failed, setFailed] = useState(false);
    const [redirect, setRedirect] = useState(false);
    const [won, setWon] = useState(false);
    const [played, setPlayed] = useState(null); // null while checking

    // Checked once: the server knows about logged-in players, guests rely on this browser
    useEffect(()=>{
        async function checkPlayed(){
            const token = localStorage.getItem('token')
            if(token){
                try{
                    const response = await fetch(`${server_url}/profile`, { headers: { 'Authorization': token } })
                    if(response.ok){
                        const user = await response.json()
                        setPlayed(user.playedToday)
                        return
                    }
                }catch(error){
                    console.error(error)
                }
            }
            setPlayed(localStorage.getItem('playedDay') === today())
        }
        checkPlayed()
    }, [])

    // color blocks
    //const gray = "⬛";
    //const yellow = "🟨";
    //const green = "🟩";

    // Runs once when the comonent is mounted
    useEffect(()=>{
        async function loadWord(){
            const wotd = await getWord();
            setWord(wotd ?? '')
            setFailed(!wotd)
        }
        loadWord()
    }, [])

    const navigate = useNavigate();

    const redir = (red, match, gameRound) => {
        setRedirect(red);
        setWon(match);
        setRound(gameRound);
    }

    // Runs after every render
    useEffect(()=> {
        if(redirect){           
            navigate('/result', {state: {won: won, round: round, wordOfTheDay: word, day: today()}});
        }

        
    })

    if(played === null) return <p>Loading...</p>

    if(played) return (
        <div id="game">
            <Brand />
            <p>You've already played today. Come back tomorrow!</p>
            <Link to="/">Home</Link>
        </div>
    )

    return (
        <div id="game">
            <Link className="home-link" to="/">Home</Link>
            <Brand />
            <p>Six guesses. Sterkte!</p>
            <div id="grid">
                {word
                    ? <Grid onRoundEnd={redir} height={6} width={6} wotd={word}/>
                    : failed
                        ? <><p role="alert">Couldn't load today's word. Check your connection.</p>
                            <button className="button" onClick={() => window.location.reload()}>Try again</button></>
                        : <p>Loading today's word...</p>}
            </div>
        </div>
    )
}

export default Game;
