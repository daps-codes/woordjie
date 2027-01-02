import { useState } from 'react'
import { server_url } from '../js/config.js'

function FeedbackForm(){
    const [status, setStatus] = useState('')
    const [sent, setSent] = useState(false)
    const [busy, setBusy] = useState(false)

    async function handleSubmit(event){
        event.preventDefault()
        const { category, rating, message } = Object.fromEntries(new FormData(event.target))
        setBusy(true)

        try{
            const response = await fetch(`${server_url}/feedback`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': localStorage.getItem('token') ?? '' },
                body: JSON.stringify({ category, message, rating: Number(rating) || null })
            })
            if(response.status === 429) return setStatus("You've sent a few already. Try again later.")
            if(!response.ok) throw new Error(response.status)
            setSent(true)
        }catch{
            setStatus("Couldn't send that. Please try again.")
        }finally{
            setBusy(false)
        }
    }

    if(sent) return <p role="status">Thanks for the feedback!</p>

    return (
        <details className="feedback">
            <summary>Beta tester? Tell us what you think</summary>
            <form className="form" onSubmit={handleSubmit}>
                <label className="field">About
                    <select name="category">
                        <option>Bug</option>
                        <option>Word suggestion</option>
                        <option>Other</option>
                    </select>
                </label>
                <label className="field">Rating (optional)
                    <select name="rating" defaultValue="">
                        <option value="">No rating</option>
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
                    </select>
                </label>
                <label className="field">Message
                    <textarea name="message" rows="4" maxLength="500" required />
                </label>
                <p><small>Please don't include personal details.</small></p>
                <p role="alert">{status}</p>
                <button className="button" disabled={busy}>Send feedback</button>
            </form>
        </details>
    )
}

export default FeedbackForm
