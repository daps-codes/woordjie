import { server_url } from '../js/config.js'
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"


function Register(){
    const navigate = useNavigate();
    const [message, setMessage] = useState('')
    const [busy, setBusy] = useState(false)

    async function handleSubmit(event){
        event.preventDefault();
        const userObj = Object.fromEntries(new FormData(event.target).entries());
        setBusy(true)
        setMessage('')

        try{
            const response = await fetch(`${server_url}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userObj)
            });
            // the server answers 503 when the email is taken
            if(response.status === 503) return setMessage("That email may already be registered. Try logging in.")
            if(response.status === 400 || response.status === 409) return setMessage((await response.json()).message)
            if(response.status === 429) return setMessage((await response.json()).message)
            if(!response.ok) throw new Error(`Response status: ${response.status}`)

            navigate('/login', {state: {message: "Account created. Log in below."} });
        }catch(error){
            console.error(error)
            setMessage("Couldn't create your account. Check your connection and try again.")
        }finally{
            setBusy(false)
        }
    }

    return(
        <div id="auth" className="container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit} id="register" className="form">
                <label className="field">Username
                    <input type="text" name="name" autoComplete="username" required
                        pattern="[A-Za-z0-9_]{3,20}" title="3 to 20 letters, numbers or underscores" />
                </label>
                <label className="field">Email address
                    <input type="email" name="email" autoComplete="email" required />
                </label>
                <label className="field">Password
                    <input type="password" name="password" autoComplete="new-password" minLength={8} required />
                </label>
                <p role="alert">{message}</p>
                <button className="button" disabled={busy}>{busy ? 'Registering...' : 'Register'}</button>
                <p><small>There's no password reset yet, so keep yours safe. See our <Link to="/privacy">privacy notice</Link>.</small></p>
                <p>Already a user? <Link to="/login">Log in</Link></p>
            </form>
        </div>
    )
}

export default Register
