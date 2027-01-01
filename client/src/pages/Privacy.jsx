import { Link } from 'react-router-dom'

// Replace with an address you check
const CONTACT = 'your-email@example.com'

function Privacy(){
    return (
        <main className="container privacy">
            <h1>Privacy</h1>
            <h3>What we store</h3>
            <p>If you register: your name, email address, a scrambled (hashed) copy of your password, the date you joined, your streak and any profile picture.</p>
            <p>For every finished game: the date, word, result, number of guesses and whether a hint appeared. Guests are counted using a random ID kept in their browser. Your browser also stores your login and game progress.</p>
            <h3>Why</h3>
            <p>To run your account and streak, protect the site from abuse and see how the game is played. We don't sell your data or show ads.</p>
            <h3>Who helps us run it</h3>
            <p>Render (hosting), Turso (database), Cloudinary (pictures), and Google Fonts and Font Awesome (which receive your IP address when pages load). Google Gemini writes hints from the word alone and receives nothing about you.</p>
            <h3>Your choices</h3>
            <p>Account data is kept until you delete your account, which you can do from Edit profile. To ask for a copy or a correction, email {CONTACT}. You can also complain to the UK Information Commissioner's Office.</p>
            <Link to="/">Home</Link>
        </main>
    )
}

export default Privacy
