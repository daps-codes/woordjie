import { server_url } from '../js/config.js'
import { useLocation, Link } from "react-router-dom"
import { useState } from "react"
import { useAuth } from '../auth/auth.js'


function Login(){
    const { login } = useAuth();
    const location = useLocation();
    const [message, setMessage] = useState(location.state?.message ?? '')

    async function handleSubmit(event){
        event.preventDefault();
        const userObj = Object.fromEntries(new FormData(event.target).entries());

        try{
            const response = await fetch(`${server_url}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userObj)
            });

            if(response.status === 401 || response.status === 404){
                return setMessage("Email or password is incorrect.")
            }
            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }

            const result = await response.json()
            await login(result.token) // GuestOnly then moves on to the profile
        }catch(error){
            console.error(error)
            setMessage("Couldn't log you in. Check your connection and try again.")
        }
    }

    return(
        <div id="auth" className="container">
            <p id="response">{message}</p>
            <h3>Log In</h3>
            <form onSubmit={handleSubmit} id="login" className="form">
                <div className="field">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Log In"}/>
                <p>Not a user? <Link to="/register">Register</Link></p>
            </form>
        </div>
    )
}

export default Login
