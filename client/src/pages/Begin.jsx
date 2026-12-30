import { Link } from 'react-router-dom'

function Begin(){
    return (
        <div className='container' id='begin'>
            <h1>Ready to play?</h1>
            <p>Five guesses to find today's six-letter South African word.</p>
            <div className='button-container'>
                <Link className='button' to="/game">Play</Link>
                <Link className='button secondary' to="/bye">Not now</Link>
            </div>
        </div>
    )
}

export default Begin
