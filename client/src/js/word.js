import { server_url } from './config.js'

// Fetches the word of the day from the server
export async function getWord(){
    try{
        const response = await fetch(`${server_url}/data/word`);
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`)
        }
        const result = await response.json();
        return result.word;
    }catch(error){
        console.error(error.message);
    }
}
