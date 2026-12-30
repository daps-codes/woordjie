import { Link } from 'react-router-dom'

function NotFound(){
    return (
        <div className="container">
            <h1>Page not found</h1>
            <p>There's nothing at this address.</p>
            <Link className="button" to="/">Go home</Link>
        </div>
    )
}

export default NotFound
