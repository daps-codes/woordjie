import { useNavigate, useLocation, Link } from "react-router-dom"
import { useState } from "react"
import { saveResult } from '../js/streak.js'

const server_url = "http://localhost:3000"

function Login(){
    const navigate = useNavigate();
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

            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }

            const result = await response.json()
            localStorage.setItem('token', result.token)
            localStorage.removeItem('user') // may belong to another account
            await saveResult() // covers a game played before logging in
            navigate('/profile')
        }catch(error){
            console.error(error)
            setMessage("Username or Password is incorrect.")
        }
    }

    return(
        <div id="auth" className="container">
            <p id="response">{message}</p>
            <h3>Log In</h3>
            <form onSubmit={handleSubmit} id="login" className="form">
                <div className="field">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" name="email" placeholder="user@example.com" required></input>
                </div>

                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" required></input>
                </div>
                <input className="button" type="submit" value={"Log In"}/>
                <p>Not a user? <Link to="/register">Register</Link></p>
            </form>
        </div>
    )
}

export default Login
