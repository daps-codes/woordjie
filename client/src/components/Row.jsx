import '../App.css'
import { useEffect } from 'react'
import { saveGuess } from '../js/progress.js'
import { scoreGuess } from '../js/score.js'

const colours = { green: "var(--green)", yellow: "var(--gold)", gray: "var(--gray)" }

function Row({ width, id, wotd, onSendData, savedGuess }){
    const arr = new Array(width).fill('');
    let cellId = 0;

    const evaluateGuess = (guess) => {
        const outcomes = scoreGuess(guess, wotd).map((name) => colours[name]);

        outcomes.forEach((colour, j) => {
            const cell = document.getElementById(`${id}-${j}`);
            cell.value = guess[j];
            cell.style.backgroundColor = colour;
            cell.style.border = colour;
            cell.disabled = true;
        });

        localStorage.setItem(`Outcome-${id}`, JSON.stringify(outcomes))
    }

    // redraw a guess made before the page was reloaded
    useEffect(() => {
        if(savedGuess) evaluateGuess(savedGuess)
    }, [])

    const handleInput = (event) =>{
        const elemID = Number(event.target.id.substring(2));
        const keyPressed = event.target.value.toUpperCase();

        //Handles only alphabetical inputs
        if(keyPressed != keyPressed.toLowerCase()){
            arr[elemID] = keyPressed;

            if(elemID != width-1){
                document.getElementById(`${id}-${elemID+1}`).focus();
            }
            event.target.style.border = "2px solid gray";
        } else{
            arr[elemID] = '';
            event.target.value = '';
        }
    }

    const clearCell = (index) => {
        const cell = document.getElementById(`${id}-${index}`);
        cell.style.border = "2px solid rgb(199, 198, 198)";
        cell.value = '';
        arr[index] = '';
    }

    const handleKey = (event) => {
        const elemID = Number(event.target.id.substring(2));

        if(event.key === 'Backspace'){
            event.preventDefault();
            const emptyCell = event.target.value == '' && elemID > 0;
            clearCell(emptyCell ? elemID-1 : elemID);

            if(elemID > 0){
                document.getElementById(`${id}-${elemID-1}`).focus();
            }
        }else if(event.key === "Enter" && elemID == width-1){
            const guess = arr.join('');
            // ignore incomplete rows, or Enter before the word has loaded
            if(guess.length !== width || !wotd) return;
            evaluateGuess(guess);
            saveGuess(wotd, guess);
            onSendData(id, guess === wotd);
        }
    }

    return (
        <div className="row" id={id}>
        {
            arr.map(()=> {
                return <input key={cellId} id={`${id}-${cellId++}`} className="cell" maxLength="1"
                onChange={handleInput}
                onKeyDown={handleKey}
                disabled={id != 0}></input>;
            })
        }
        </div>
    )
}

export default Row;
