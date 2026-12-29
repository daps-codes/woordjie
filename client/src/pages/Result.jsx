import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { saveResult } from '../js/streak.js';

function Result(){
    const location = useLocation();
    const { won, round, wordOfTheDay, day } = location.state;

    const congrats = "Congratulations! You win. The Word of the Day is";
    const lossMsg = "Unfortunately you lost. The Word of the Day is";
    const user = localStorage.getItem('user')

    useEffect(()=>{
        localStorage.setItem('won', won);
        localStorage.setItem('round', round);
        localStorage.setItem('wotd', wordOfTheDay);
        localStorage.setItem('playedDay', day);
        saveResult();

        const resultGrid = document.getElementById('result-grid');
        
        resultGrid.innerHTML = new Array(round).fill('').map((item, index)=>{
            return `<div style="display: flex; gap: 4px;">${JSON.parse(localStorage.getItem(`Outcome-${index}`)).map((item)=>{
                return  `<div style="background-color: ${item}; width: 1rem; height:1rem;"></div>`
            }).join('')}</div>`}
            ).join('');
        
    }, [won, round, wordOfTheDay, day])  
    return (
        <div className='container'>
            <div id='result-grid'></div>
            <p> Score: {round}/6</p>
            <p>{won == true ? congrats : lossMsg} {wordOfTheDay}</p>
            <button className='button'>
                {user ? <Link to="/">Continue</Link> : <Link to="/bye">Continue</Link>}
            </button>
        </div>
    )
}

export default Result;
