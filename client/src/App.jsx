import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css'

function App(){
    const user = JSON.parse(localStorage.getItem('user'));
    let round = localStorage.getItem('round')
    const wotd = localStorage.getItem('wotd')

    useEffect(()=>{
        const resultGrid = document.getElementById('result-grid');

        if(round){
            round = Number(round)
        resultGrid.innerHTML = new Array(round).fill('').map((item, index)=>{
            return `<div style="display: flex; gap: 4px;">${JSON.parse(localStorage.getItem(`Outcome-${index}`)).map((item)=>{
                return  `<div style="background-color: ${item}; width: 1rem; height:1rem;"></div>`
            }).join('')}</div>`}
            ).join('');
        }
    })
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
            </div>}

            {user &&
                <div id ="loggedIn">
                    <div id="navbar">
                        <div className='left'>
                            <h1>Wordle</h1>
                        </div>

                        <div className='right'>
                            <p>{user.name}</p>
                            <Link to={'/profile'}><img className='profile-picture' src={user.profile_pic_url}></img></Link>
                            <p>{`🔥 ${user.streak}`}</p>
                        </div>
                    </div>

                    <div id='body'>
                        <p>Today's Result</p>
                        <div id='result-grid'></div>
                        <p>{`Score: ${round}/6`}</p>
                        <p>{`Word Of The Day is`}</p>
                        <p>{`${wotd}`}</p>
                    </div>
                </div>
            }
        </div>
    )
}

export default App