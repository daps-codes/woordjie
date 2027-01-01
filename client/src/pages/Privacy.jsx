import { Link } from 'react-router-dom'

// Details
const OWNER = 'Oladapo Jaiyeola'
const ADDRESS = 'Johannesburg, 2092, South Africa'
const CONTACT = 'oladapojaiyeola616@gmail.com'
const HOSTED_IN = 'The United States and India'
const UPDATED = '1 January 2027'

function Privacy(){
    return (
        <main className="container privacy">
            <h1>Privacy notice</h1>
            <p><small>Last updated {UPDATED}</small></p>
            <p>This notice explains how we handle your personal information under South Africa's Protection of Personal Information Act, 2013 (POPIA).</p>

            <h3>Who is responsible</h3>
            <p>{OWNER}, {ADDRESS}. For privacy questions and requests, contact our Information Officer, {OWNER}, at {CONTACT}.</p>

            <h3>What we collect</h3>
            <p><strong>From you, if you register:</strong> your username, email address, password (stored only in scrambled form) and any profile picture.</p>
            <p><strong>As you use the site:</strong> the date you joined, your streak, and for each finished game the date, word, result, number of guesses and whether a hint appeared. Guests are counted with a random ID. Your IP address is processed to limit abuse and may appear in server logs.</p>
            <p><strong>In your browser:</strong> we use local storage to keep you logged in and save your game. We don't use advertising cookies.</p>

            <h3>Why, and whether you have to</h3>
            <p>We use it to run your account and streak, which you ask us to do when you register, and for our legitimate interest in keeping the site secure and understanding how the game is played.</p>
            <p>Giving us information is voluntary, and no law requires it. You can play without an account. To register you must give a username, email and password. A picture is optional.</p>

            <h3>Who receives it</h3>
            <p>Service providers who run the site for us: Render (hosting), Turso (database) and Cloudinary (pictures). Google Fonts and Font Awesome receive your IP address when pages load. Google Gemini writes hints from the word alone. We don't sell your information or use it for direct marketing.</p>

            <p>The site administrator can see your username, email address, join date and streak, to manage accounts and deal with abuse, and may suspend or remove an account.</p>

            <h3>Transfers outside South Africa</h3>
            <p>These providers process information outside South Africa, including in {HOSTED_IN}. Their data protection laws may differ from POPIA. We transfer only what is needed to provide the service you ask for, as section 72 of POPIA allows.</p>

            <h3>How long we keep it, and security</h3>
            <p>Account information is kept until you delete your account, which you can do from Edit profile. Anonymous guest results are kept for statistics. Passwords are hashed and the site uses encrypted connections. If your information is compromised, we will tell you and the Information Regulator, as section 22 requires.</p>

            <h3>Children</h3>
            <p>If you are under 18, please don't register unless a parent or guardian agrees. If a child has registered without that, contact us and we will delete the account.</p>

            <h3>Your rights</h3>
            <p>You may ask what we hold about you, get access to it, have it corrected or deleted, and object to how we use it. Contact us at {CONTACT}.</p>

            <h3>Complaints</h3>
            <p>Please contact us first. You may also complain to the Information Regulator (South Africa): POPIAComplaints@inforegulator.org.za, 010 023 5200, or <a href="https://inforegulator.org.za" target="_blank" rel="noreferrer">inforegulator.org.za</a>. If you are in the UK, you can complain to the Information Commissioner's Office.</p>

            <Link to="/">Home</Link>
        </main>
    )
}

export default Privacy
