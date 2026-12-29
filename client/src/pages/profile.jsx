import { useEffect } from 'react'
import { useAuth } from '../auth/auth.js'
import { useNavigate, Link } from 'react-router-dom';

const default_pic = 'https://qph.cf2.quoracdn.net/main-qimg-f32f85d21d59a5540948c3bfbce52e68'

function Profile(){
    const navigate = useNavigate()
    const { user, refreshUser } = useAuth()

    useEffect(() => { refreshUser() }, [refreshUser])

    if(!user) return <p>Loading profile...</p>

    return(
        <div id="profile-page">
            <div className='inner-container'>
                <Link className='button' to={"/"}>Back</Link>
                <div className="profile-pic-wrapper">
                    <img className="profile-pic" src={user.profile_pic_url || default_pic} alt="" />
                </div>

                <div id='content'>
                    <p id="name">{user.name}</p>

                    <div id="center">
                        <div>
                            <label>Email Address
                                <p id="email">{user.email}</p>
                            </label>
                            <label>Date Joined
                                <p id="date">{user.date_joined}</p>
                            </label>
                        </div>
                        <button onClick={() => navigate("/edit-profile")} className="button edit-btn" id="editBtn">Edit</button>
                    </div>

                    <label id="streak-label">Streak
                        <p id="streak">{user.streak}</p>days
                    </label>
                </div>
            </div>
        </div>
    )
}

export default Profile
