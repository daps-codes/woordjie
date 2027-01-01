import { server_url } from '../js/config.js'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeleteAccount from "../components/DeleteAccount.jsx";
import { useAuth } from "../auth/auth.js";

const default_pic = '/default-avatar.svg'

function EditProfile(){
    const navigate = useNavigate()
    const { user, refreshUser } = useAuth()
    const [picture, setPicture] = useState(null) // newly chosen image, if any
    const [status, setStatus] = useState({ text: '', colour: 'green' })

    if(!user) return <p>Loading...</p>

    const upload = (event) => {
        const image = event.target.files[0];
        if(!image) return;

        if (!image.type.startsWith('image/')) {
            return setStatus({ text: 'Choose an image file.', colour: '#a32020' });
        }
        // check if size (in bytes) exceeds 7 MB (encoding adds about a third)
        if (image.size > 7_000_000) {
            return setStatus({ text: 'Choose an image under 7MB.', colour: '#a32020' });
        }

        const fileReader = new FileReader();
        fileReader.onload = () => setPicture(fileReader.result);
        fileReader.readAsDataURL(image);
    }

    async function handleSubmit(event){
        event.preventDefault();
        const details = Object.fromEntries(new FormData(event.target).entries())
        details.name = details.name || user.name
        details.email = details.email || user.email
        details.pp_url = picture

        try{
            const response = await fetch(`${server_url}/profile`, {
                method: 'PUT',
                headers: {
                    'Authorization': localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(details)
            });

            if(response.status === 400 || response.status === 409){
                return setStatus({ text: (await response.json()).message, colour: '#a32020' })
            }
            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }
            const result = await response.json()
            await refreshUser()
            setStatus({ text: result.message, colour: 'green' })
        }catch(error){
            console.error(error)
            setStatus({ text: 'Profile update failed.', colour: 'red' })
        }
    }

    return (
        <>
        <form onSubmit={handleSubmit} id="edit-profile">
            <button type="button" className="button" onClick={() => navigate('/profile')}>Back</button>

            <div className="profile-picture" style={{ backgroundImage: `url("${picture || user.profile_pic_url || default_pic}")` }}>
                <h1 className="upload-icon">
                    <i className="fa fa-camera" aria-hidden="true"></i>
                </h1>
                <input className="file-uploader" type="file" onChange={upload} accept="image/*" />
            </div>

            <div className="field">
                <label htmlFor="name">Username</label>
                <input type="text" id="name" name="name" placeholder={user.name}></input>
            </div>

            <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder={user.email}></input>
            </div>

            <p id="status" style={{ color: status.colour }}>{status.text}</p>
            <button className="button edit-btn" id="editBtn">Save Changes</button>
        </form>
        <DeleteAccount />
        </>
    )
}

export default EditProfile;
