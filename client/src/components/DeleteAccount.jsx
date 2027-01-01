import { useState } from 'react'
import { useAuth } from '../auth/auth.js'
import { server_url } from '../js/config.js'

function DeleteAccount(){
    const { logout } = useAuth()
    const [message, setMessage] = useState('')

    async function handleSubmit(event){
        event.preventDefault()
        const password = new FormData(event.target).get('password')

        try{
            const response = await fetch(`${server_url}/profile`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json', 'Authorization': localStorage.getItem('token') },
                body: JSON.stringify({ password })
            })
            if(response.status === 403) return setMessage('That password is incorrect.')
            if(!response.ok) throw new Error(`Response status: ${response.status}`)
            logout()
        }catch(error){
            console.error(error)
            setMessage("Couldn't delete your account. Try again.")
        }
    }

    return (
        <details className="container">
            <summary>Delete my account</summary>
            <form className="form" onSubmit={handleSubmit}>
                <p>This permanently removes your account, streak, picture and game history.</p>
                <label className="field">Password
                    <input type="password" name="password" autoComplete="current-password" required />
                </label>
                <p role="alert">{message}</p>
                <button className="button danger">Delete permanently</button>
            </form>
        </details>
    )
}

export default DeleteAccount
