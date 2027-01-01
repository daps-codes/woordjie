import { server_url } from './config.js'
import { today } from './streak.js'

// Sends a finished game to the server for the admin statistics
export async function recordGame({ won, rounds }){
    let guestId = localStorage.getItem('guestId')
    if(!guestId){
        guestId = crypto.randomUUID()
        localStorage.setItem('guestId', guestId)
    }
    const hint = JSON.parse(localStorage.getItem('hint'))

    try{
        await fetch(`${server_url}/games`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': localStorage.getItem('token') ?? '' },
            body: JSON.stringify({ won, rounds, guestId, hinted: hint?.day === today() })
        })
    }catch(error){
        console.error(error)
    }
}
