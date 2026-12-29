import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const server_url = "http://localhost:3000"

function EditProfile(){
    const navigate = useNavigate()

    const user = JSON.parse(localStorage.getItem('user'))
    
    const goBack = (event) => {
        event.preventDefault()
        window.location.href = '/profile'
    }

    const upload = () => {
        const fileUploadInput = document.querySelector('.file-uploader');
        
        // using index [0] to take the first file from the array
        const image = fileUploadInput.files[0];

        // check if the file selected is not an image file
        if (!image.type.includes('image')) {
            return alert('Only images are allowed!');
        }

        // check if size (in bytes) exceeds 10 MB
        if (image.size > 10_000_000) {
            return alert('Maximum upload size is 10MB!');
        }

        const fileReader = new FileReader();
        fileReader.readAsDataURL(image);

        fileReader.onload = (fileReaderEvent) => {
        const profilePicture = document.querySelector('.profile-picture');
        profilePicture.style.backgroundImage = `url(${fileReaderEvent.target.result})`;
        
        try{
            localStorage.setItem('URL',fileReaderEvent.target.result)
        }catch(e){
            console.error("Storage quota exceeded")
        }     
    }

    }

    useEffect(()=>{
       document.getElementsByClassName("profile-picture")[0].style.backgroundImage = `url("${user.profile_pic_url == ''? 'https://qph.cf2.quoracdn.net/main-qimg-f32f85d21d59a5540948c3bfbce52e68' : user.profile_pic_url}")` 
    }, [])

    async function handleSubmit(event){
        event.preventDefault();
        const formData = new FormData(event.target)
        const details = Object.fromEntries(formData.entries())
        const url = `${server_url}/profile`
        details.pp_url = localStorage.getItem('URL')
        details.name = details.name === '' ? user.name : details.name 
        details.email = details.email === '' ? user.email : details.name 

        try{
            const response = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Authorization': localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(details)
            });

            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }
            const result = await response.json()
            
            document.getElementById('status').style.color = 'green'
            document.getElementById('status').textContent = result.message
            localStorage.setItem('profileUpdated', true);
        }catch(error){
            console.error(error)
             document.getElementById('status').style.color = 'red'
            document.getElementById('status').textContent = 'Profile update failed.'
        }
        
    }

    return (
        <>
        <form onSubmit={handleSubmit} id="edit-profile">
            <button className="button" onClick={goBack}>{'Back'}</button>
           
           {/* <div className="field">
                <div className="profile-pic-wrapper">
                    <img className="profile-pic" src={null} />
                </div>
            </div>
           */}
            <div className="profile-picture">
            <h1 className="upload-icon">
                <i className="fa fa-camera" aria-hidden="true"></i>
            </h1>
            <input
                className="file-uploader"
                type="file"
                onChange={upload}
                accept="image/*"
            />
            </div>

            <div className="field">
                <label htmlFor="name">Name</label>
                <input type="name" name="name" placeholder={user.name}></input>
            </div>

            <div className="field">
                <label htmlFor="email">Email Address</label>
                <input type="email" name="email" placeholder={user.email}></input>
            </div>

            <p id="status"></p>
            <button className="button edit-btn" id="editBtn">Save Changes</button>
        </form>
        </>
    )
}

export default EditProfile;