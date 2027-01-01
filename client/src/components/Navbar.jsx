import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import FireIcon from './FireIcon.jsx'

const default_pic = '/default-avatar.svg'

function Navbar({ user, onLogout }){
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const close = (event) => { if(event.key === 'Escape') setOpen(false) }
        window.addEventListener('keydown', close)
        return () => window.removeEventListener('keydown', close)
    }, [])

    return (
        <header className="topbar">
            <Brand />
            <p className="streak" aria-label={`Streak: ${user.streak}`}><FireIcon />{user.streak}</p>
            <button type="button" className="burger" aria-label="Menu" aria-expanded={open}
                aria-controls="main-menu" onClick={() => setOpen(!open)}>
                <span /><span /><span />
            </button>
            <nav id="main-menu" className={open ? 'menu open' : 'menu'}>
                <Link to="/profile" className="menu-profile">
                    <img src={user.profile_pic_url || default_pic} alt="" />
                    <span>{user.name}</span>
                </Link>
                <Link to="/history">Past results</Link>
                {Boolean(user.is_admin) && <Link to="/dashboard">Dashboard</Link>}
                <button type="button" onClick={onLogout}>Log out</button>
            </nav>
        </header>
    )
}

export default Navbar
