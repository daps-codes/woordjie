// Returns 'green', 'yellow' or 'gray' for each letter of the guess
export function scoreGuess(guess, answer){
    const result = new Array(answer.length).fill('gray')
    const unused = {}

    // Greens first, counting the answer's letters that are left over
    for(let i = 0; i < answer.length; i++){
        if(guess[i] === answer[i]) result[i] = 'green'
        else unused[answer[i]] = (unused[answer[i]] || 0) + 1
    }

    // Then yellows, only while copies of that letter remain
    for(let i = 0; i < answer.length; i++){
        if(result[i] !== 'green' && unused[guess[i]] > 0){
            result[i] = 'yellow'
            unused[guess[i]]--
        }
    }
    return result
}
