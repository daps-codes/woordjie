import { useEffect, useState } from 'react';
import ShareButton from '../components/ShareButton.jsx';
import { today } from '../js/streak.js';
import { server_url } from '../js/config.js';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { recordGame } from '../js/record.js';
import { saveResult } from '../js/streak.js';
import { useAuth } from '../auth/auth.js';

function ResultView(){
    const location = useLocation();
    const { won, round, wordOfTheDay, day } = location.state;

    const congrats = "Congratulations! You win. The Word of the Day is";
    const lossMsg = "Unfortunately you lost. The Word of the Day is";
    const { token, refreshUser } = useAuth()

    const [definition, setDefinition] = useState('')

    useEffect(()=>{
        fetch(`${server_url}/data/word`)
            .then((response) => response.ok ? response.json() : null)
            // skip it if the word has changed since this game
            .then((result) => { if(result?.word === wordOfTheDay) setDefinition(result.definition) })
            .catch((error) => console.error(error))
    }, [wordOfTheDay])

    useEffect(()=>{
        localStorage.setItem('won', won);
        localStorage.setItem('round', round);
        localStorage.setItem('wotd', wordOfTheDay);
        localStorage.setItem('playedDay', day);
        saveResult().then(refreshUser);
        if(day === today()) recordGame({ won, rounds: round });

        const resultGrid = document.getElementById('result-grid');
        
        resultGrid.innerHTML = new Array(round).fill('').map((item, index)=>{
            return `<div style="display: flex; gap: 4px;">${JSON.parse(localStorage.getItem(`Outcome-${index}`)).map((item)=>{
                return  `<div style="background-color: ${item}; width: 1rem; height:1rem;"></div>`
            }).join('')}</div>`}
            ).join('');
        
    }, [won, round, wordOfTheDay, day, refreshUser])  
    return (
        <div className='container'>
            <div id='result-grid'></div>
            <p> Score: {round}/6</p>
            <p>{won == true ? congrats : lossMsg} {wordOfTheDay}</p>
            {definition && <>
                <p>{definition}</p>
                <p><small>Definitions from <a href={`https://en.wiktionary.org/wiki/${wordOfTheDay.toLowerCase()}`} target="_blank" rel="noreferrer">Wiktionary</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>)</small></p>
            </>}
            <ShareButton won={won} rounds={round} date={day} />
            <Link className='button' to={token ? "/" : "/bye"}>Continue</Link>
        </div>
    )
}

// there's nothing to show without a finished game, e.g. from a bookmark
function Result(){
    return useLocation().state ? <ResultView /> : <Navigate to="/" replace />
}

export default Result;
