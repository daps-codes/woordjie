import { Link } from 'react-router-dom'
import { useAuth } from '../auth/auth.js'

function Bye(){
    const { token } = useAuth()

    return (
        <div className='container'>
            <p>Thanks for playing Woordjie. Goodbye.</p>
            {token
                ? <p><Link to="/">Home</Link></p>
                : <p><Link to="/register">Register</Link> or <Link to="/login">Log In</Link> to save your progress.</p>}
        </div>
    )
}

export default Bye;
