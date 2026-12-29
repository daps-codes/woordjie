import Row from './Row.jsx'
import '../App.css'
import { useState, useEffect } from 'react';
import { loadGuesses } from '../js/progress.js';

function Grid({ height , width, wotd, onRoundEnd}){
    const arr = new Array(height).fill(0);
    let rowId = 0;

    // carry on from where the player left off
    const [saved] = useState(() => loadGuesses(wotd));
    const [activeRow, setActiveRow] = useState(saved.length);
    const [match, setMatch] = useState(saved.includes(wotd));

    const updateActiveRow = (rowID, wordMatch) => {
        setActiveRow(rowID+1);
        setMatch(wordMatch);
    }

    useEffect(()=>{
        if(activeRow == height || match){
            onRoundEnd(true, match, activeRow);
        }else{
            const activeR = document.getElementsByClassName('row')[activeRow];

            for(const cell of activeR.children){
               cell.disabled = false;
               if(cell.id.substring(2) == '0'){
                    cell.focus();
                }
            }
        }
    }, [activeRow, match])

    return (
        <div className="grid">
        {arr.map((_, i) => {
            return <Row onSendData={updateActiveRow} savedGuess={saved[i]} key={rowId} id={rowId++} width={width} wotd={wotd}/>;
        })}
        </div>
    );
}

export default Grid;
