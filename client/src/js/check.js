import { server_url } from './config.js'

// true or false, or null if the server couldn't be asked
export async function checkWord(word){
    try{
        const response = await fetch(`${server_url}/data/check/${word}`)
        if(!response.ok) throw new Error(`Response status: ${response.status}`)
        return (await response.json()).valid
    }catch(error){
        console.error(error)
        return null
    }
}
