const server_url = "http://localhost:3000"

export const today = () => new Date().toLocaleDateString('en-CA')

// Sends today's result (if there is one) to the server
export async function saveResult(){
    const token = localStorage.getItem('token')
    if(!token || localStorage.getItem('playedDay') !== today()) return

    try{
        const response = await fetch(`${server_url}/data/update-streak`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': token },
            body: JSON.stringify({ won: localStorage.getItem('won') === 'true' })
        })
        if(!response.ok) throw new Error(`Response Status: ${response.status}`)

        const { streak } = await response.json()
        const user = JSON.parse(localStorage.getItem('user'))
        if(user) localStorage.setItem('user', JSON.stringify({ ...user, streak }))
    }catch(error){
        console.error(error)
    }
}
