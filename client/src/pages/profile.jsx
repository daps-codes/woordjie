import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';

const server_url = "http://localhost:3000"
const default_pic = 'https://qph.cf2.quoracdn.net/main-qimg-f32f85d21d59a5540948c3bfbce52e68'

function Profile(){
    const navigate = useNavigate()
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))

    //gets profile data on render
    useEffect(()=>{
        async function fetchData(){
            try{
                const response = await fetch(`${server_url}/profile`, {
                    headers: { 'Authorization': localStorage.getItem('token') ?? '' }
                });

                if(response.status === 401){
                    localStorage.removeItem('token')
                    localStorage.removeItem('user')
                    navigate('/login')
                    return
                }
                if(!response.ok){
                    throw new Error(`Response Status: ${response.status}`)
                }

                const result = await response.json();
                localStorage.setItem('user', JSON.stringify(result));
                setUser(result)
            }catch(error){
                console.error(error)
            }
        }
        fetchData()
    },[navigate])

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
